import Avatar from "./Avatar";
import Notification from "./Notification";

function Header() {
  return (
    <header className="row-start-1 p-2 flex justify-between items-center gap-4 md:px-4">
      <section className="flex items-center gap-1">
        <Notification />

        <Avatar classes="sm:w-[48px] md:ww-[64px]" />

        <span className="text-sm sm:text-[16px]">اسم المستخدم</span>
      </section>
      <section>
        <h2 className="font-medium text-primary-500 sm:text-xl">اسم الصفحة</h2>
      </section>
    </header>
  );
}

export default Header;
