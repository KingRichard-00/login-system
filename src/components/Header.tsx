import Link from "next/link";

const Header = () => {
  return (
    <div className="flex justify-between bg-orange-200 text-orange-500 px-4 py-2">
      <div className="flex items-center">
        <div className="mx-2">About</div>
        <div className="mx-2">Store</div>
      </div>
      <div className="flex items-center">
        <Link href="/login" className="mx-2">
          Login
        </Link>
        <i className="fa-duotone fa-regular fa-user mx-2 text-2xl text-orange-600"></i>
      </div>
    </div>
  );
};

export default Header;
