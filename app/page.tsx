import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <>
      {/* <Link href="/Component">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Go to Component Page
        </h1>

      </Link> */}

      <div className=" border-1  w-full h-screen p-4 box-border ">
        <div className="bg-amber-500  border-1 rounded-[5px] w-[25%] h-[30%] p-5 ">
          <div className=" flex justify-evenly ">
            <h1 className="text-1xl font-bold text-white">
              snippets
            </h1>


            <h1 className="text-1xl font-bold text-white">
              <Link href="/Component">
                New

              </Link>

            </h1>
          </div>
        </div>
      </div>



    </>


  );
}
