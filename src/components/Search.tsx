import Link from "next/link";

const Search = () => (
  <div className="flex flex-col justify-center items-center flex-1 bg-orange-100 gap-8">
    <div className="text-6xl text-orange-500">Foogle</div>
    <div className="flex items-center bg-orange-200 border border-orange-300 rounded-full w-80 p-4">
      <i className="fa-solid fa-magnifying-glass text-2xl text-orange-400"></i>
      <input className="bg-orange-200 mx-1 flex-1 text-lg text-orange-800 p-1" />
    </div>
    <div className="">
      <Link href="https://tatum-tech-gt-next-gen.vercel.app" target="_blank">
        <button className="px-4 py-2 cursor-pointer bg-violet-200 text-violet-600 mx-2 rounded-lg">
          Check out this beautiful site!
        </button>
      </Link>
      <Link href="/cool-feature" target="_blank">
        <button className="px-4 py-2 cursor-pointer rounded-lg bg-violet-200 text-violet-600 m-2">
          Wanna checkout a cool feature?
        </button>
      </Link>
    </div>
  </div>
);

export default Search;
