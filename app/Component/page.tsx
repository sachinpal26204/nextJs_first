import Navbar from "@/GlobalComponet/page"
import Image from "next/image"
import sunset from "../../public/sunset.jpg"
export default function Page() {
  return (


    <>
      {/* <Navbar /> */}

      <div className="relative h-screen w-full">


        <div >
          <Image
            src={sunset}
            alt="Sunset Image"

            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 ">
          <h1 className="text-3xl font-bold text-white text-center">
            Hello, Next.js!
          </h1>
        </div>

      </div>

    </>

  )

}