import dynamic from "next/dynamic";

const AddressesListItem = dynamic(() => import("./AddressesListItem"), {
  ssr: false,
});

function AddressesList({ addresses }) {
  return (
    <>
      {addresses.map((address) => (
        <AddressesListItem key={address.id} address={address} />
      ))}
    </>
  );
}

export default AddressesList;
