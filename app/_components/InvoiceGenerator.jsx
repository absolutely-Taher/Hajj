"use client";

import { Table, TD, TH, TR } from "@ag-media/react-pdf-table";
import {
  Document,
  Image,
  Page,
  PDFViewer,
  Text,
  View,
} from "@react-pdf/renderer";
import { useEffect, useState } from "react";
import { registerTajawalFont } from "../_lib/utils/pdfFonts";

export default function InvoiceGenerator({ type, requestData }) {
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      await registerTajawalFont();
      setFontReady(true);
    };
    load();
  }, []);

  if (!fontReady) return <p>جاري التحميل...</p>;

  return (
    <div className="w-full h-[90vh]">
      <PDFViewer width="100%" height="100%">
        <InvoicePDF type={type} requestData={requestData} />
      </PDFViewer>
    </div>
  );
}

function InvoicePDF({ type, requestData }) {
  const tableData = requestData?.orderItems?.map((item) => ({
    title: item.title,
    quantity: item.quantity,
    price: item.price,
    totalPrice: item.quantity * item.price,
  }));
  const totalData = [
    {
      label: "رسوم الشحن",
      value:
        type === "product"
          ? (requestData?.orderData?.shippingPrice || 0).toLocaleString() +
            " ر.س"
          : (requestData?.shippingPrice || 0).toLocaleString() + " ر.س",
    },
    {
      label: "المجموع الإجمالي",
      value: requestData?.totalPrice?.toLocaleString() + " ر.س",
    },
  ];

  const address =
    type === "product"
      ? requestData?.orderData?.shippingAddressData ||
        requestData?.shippingAddressData ||
        {}
      : requestData?.shippingAddressData || {};

  // Extracting customer details from the address
  const customerName =
    `${address?.first_name || ""} ${address?.last_name || ""}`.trim() || "-";
  const customerPhone = address?.phone_number || "-";
  const state = address?.state || "-";
  const city = address?.city || "-";
  const district = address?.district || "-";
  const street = address?.street || "-";
  const postalCode = address?.postal_code || "-";

  console.log(requestData);

  const clientData =
    type === "product"
      ? requestData?.orderData.kitchenData || {}
      : requestData?.campaignData || {};

  const senderData =
    type === "product"
      ? requestData?.supplierData || {}
      : requestData?.kitchenData || {};

  return (
    <Document>
      <Page
        size="A4"
        style={{
          backgroundColor: "#fff",
          color: "#262626",
          fontFamily: "Tajawal",
          direction: "rtl",
          fontSize: "12px",
          padding: "30px 50px",
        }}
      >
        <View
          style={{
            flexDirection: "row-reverse",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 24,
              }}
            >
              فاتورة دفع
            </Text>
            <Text>
              رقم الفاتورة: #
              {type === "product"
                ? requestData?.orderData?.orderCode
                : requestData?.orderCode}
            </Text>
          </View>

          <View
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "2px",
            }}
          >
            <Image
              source={"/logo.png"}
              style={{
                width: 50,
                height: 50,
                marginTop: "-15px",
                marginLeft: "10px",
              }}
              alt="سفراء الإعاشة شعار"
            />
            <Text>سفراء الإعاشة</Text>
          </View>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            marginBottom: 30,
            gap: "2px",
          }}
        >
          <Text style={{ marginBottom: 10 }}>:المرسل</Text>
          <Text style={{ paddingLeft: 20 }}>
            {senderData?.name || "-"} :اسم{" "}
            {type === "product" ? "المورد" : "مركز الإعاشة"} -
          </Text>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            marginBottom: 30,
            gap: "2px",
          }}
        >
          <Text style={{ marginBottom: 10 }}>:المستلم</Text>
          <Text style={{ paddingLeft: 20 }}>
            {clientData?.name || "-"} :اسم{" "}
            {type === "product" ? "مركز الإعاشة" : "الحملة"} -
          </Text>
          <Text style={{ paddingLeft: 20 }}>
            {clientData?.email || "-"} :الإيميل -
          </Text>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "2px",
          }}
        >
          <Text style={{ marginBottom: 5 }}>:تفاصيل التسليم</Text>
          <Text style={{ paddingLeft: 20 }}>اسم المستلم: {customerName} -</Text>
          <Text style={{ paddingLeft: 20 }}>رقم الهاتف: {customerPhone} -</Text>
          <Text style={{ paddingLeft: 20 }}>
            المحافظة: {state}, المدينة: {city} -
          </Text>
          <Text style={{ paddingLeft: 20 }}>
            الحي: {district}, الشارع: {street} -
          </Text>
          <Text style={{ paddingLeft: 20 }}>الرمز البريدي: {postalCode} -</Text>
        </View>

        {/* Render the table */}
        <Table
          style={{
            width: "100%",
            borderColor: "1px solid #f3f4f6",
            margin: "20px 0",
            direction: "rtl",
          }}
        >
          <TH
            style={{
              backgroundColor: "#e5e5e5",
            }}
          >
            <TD
              style={{
                padding: 6,
              }}
            >
              الإجمالي
            </TD>
            <TD
              style={{
                padding: 6,
              }}
            >
              سعر {type === "product" ? "المنتج" : "الوجبة"}
            </TD>
            <TD
              style={{
                padding: 6,
              }}
            >
              الكمية
            </TD>
            <TD
              style={{
                padding: 6,
              }}
            >
              اسم {type === "product" ? "المنتج" : "الوجبة"}
            </TD>
          </TH>

          {tableData?.map((item, index) => (
            <TR key={index}>
              <TD
                style={{
                  padding: 6,
                }}
              >
                ر.س {item.totalPrice.toFixed(2)}
              </TD>
              <TD
                style={{
                  padding: 6,
                }}
              >
                ر.س {item.price.toFixed(2)}
              </TD>
              <TD
                style={{
                  padding: 6,
                }}
              >
                {item.quantity} {type === "product" ? "منتجات" : "وجبات"}
              </TD>
              <TD
                style={{
                  padding: 6,
                }}
              >
                {item.title}
              </TD>
            </TR>
          ))}
        </Table>

        <View
          style={{
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          <View
            style={{
              minWidth: "256px",
            }}
          >
            {totalData.slice(0, totalData.length - 1).map((item, index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <Text>{item.value}</Text>
                <Text>{item.label}</Text>
              </View>
            ))}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: "8px",
                fontWeight: "bold",
              }}
            >
              <Text>{totalData[totalData.length - 1].value}</Text>
              <Text>{totalData[totalData.length - 1].label}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
