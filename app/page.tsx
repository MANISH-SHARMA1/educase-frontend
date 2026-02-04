"use client"

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()

  return (
    <div className="w-93.75 mx-auto">
      <div className="bg-[#F7F8F9] p-5 flex flex-col h-screen justify-end gap-5">

        <div>
          <h2 className="text-[28px] text-[#1D2226] font-medium">Welcome to PopX</h2>
          <p className="text-[#1D2226]/60 text-[18px]">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi, fuga?</p>
        </div>

        <div className="space-y-2.5 font-medium">
          <button
            onClick={() => router.push("/signup")}
            className="w-full bg-[#6C25FF] text-white font-medium rounded-md py-3 cursor-pointer"
          >
            Create Account
          </button>

          <button
            onClick={() => router.push("/login")}
            className="w-full bg-[#6C25FF4B] text-[#1D2226] font-medium rounded-md py-3 cursor-pointer"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
