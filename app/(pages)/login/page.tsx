"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";

function Page() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const router = useRouter();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true)
        router.push("/profile")
        setEmail("")
        setPassword("")
        setLoading(false)
    }

    return (
        <div className='page-fade-in bg-[#F7F8F9] w-93.75 mx-auto h-screen p-5 flex flex-col gap-5'>
            <h2 className="text-[28px] font-medium text-[#1D2226]">
                Signin to your PopX account
            </h2>
            <p className="text-[#1D2226]/60 text-[18px]">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi, fuga?
            </p>

            <form
                onSubmit={handleSubmit}
                className='space-y-5'>
                <div className="relative w-full">
                    <label
                        className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-[13px] font-medium text-[#6C25FF]"
                    >
                        Email Address
                    </label>
                    <input
                        type="email"
                        placeholder="Enter email address"
                        value={email}
                        required
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full px-4 py-2 sm:py-3 text-sm rounded-md border border-[#CBCBCB]
                                placeholder-[#CBCBCB] focus:outline-none focus:ring-1
                                focus:ring-purple-500 focus:border-purple-500
                                ${loading ? "bg-gray-100 cursor-not-allowed" : ""}
                            `}
                    />
                </div>

                <div className="relative w-full">
                    <label
                        className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-[13px] font-medium text-[#6C25FF]"
                    >
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        required
                        onChange={(e) => setPassword(e.target.value)}
                        className={`w-full px-4 py-2 sm:py-3 text-sm rounded-md border border-[#CBCBCB]
                                placeholder-[#CBCBCB] focus:outline-none focus:ring-1
                                focus:ring-purple-500 focus:border-purple-500
                                ${loading ? "bg-gray-100 cursor-not-allowed" : ""}
                            `}
                    />
                </div>

                <input
                    type="submit"
                    value="Login"
                    className={`w-full text-white font-medium text-center rounded-md py-2 sm:py-3 cursor-pointer
                            ${loading ? "bg-[#CBCBCB] pointer-events-none" : "bg-purple-600"}
                        `}
                />
            </form>

        </div>
    )
}

export default Page