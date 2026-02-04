"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";

const initialFormState = {
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: true
}

function Page() {
    const [form, setForm] = useState(initialFormState)
    const [loading, setLoading] = useState(false)

    const router = useRouter()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true)
        router.push("/profile")
        setForm(initialFormState)
        setLoading(false)
    }

    return (
        <div className='page-fade-in w-93.75 mx-auto h-screen bg-[#F7F8F9] p-5 flex flex-col gap-5'>
            <h2 className="text-[28px] font-medium text-[#1D2226]">
                Create your PopX account
            </h2>

            <form
                onSubmit={handleSubmit}
                className='h-full flex flex-col justify-between'
            >
                <div className="space-y-5">
                    <div className="relative w-full">
                        <label
                            className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-[13px] font-medium text-[#6C25FF]"
                        >
                            Full Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            name="fullName"
                            type="text"
                            placeholder="Enter full name"
                            value={form.fullName}
                            required
                            onChange={handleChange}
                            className={`w-full px-4 py-2 sm:py-3 text-[13px] rounded-md border border-[#CBCBCB]
                                placeholder-[#CBCBCB] focus:outline-none focus:ring-1
                                focus:ring-[#6C25FF] focus:border-[#6C25FF]
                                ${loading ? "bg-gray-100 cursor-not-allowed" : ""}
                            `}
                        />
                    </div>

                    <div className="relative w-full">
                        <label
                            className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-[13px] font-medium text-[#6C25FF]"
                        >
                            Phone number<span className="text-red-500">*</span>
                        </label>
                        <input
                            name="phoneNumber"
                            type="text"
                            placeholder="Enter phone number"
                            value={form.phoneNumber}
                            required
                            onChange={handleChange}
                            className={`w-full px-4 py-2 sm:py-3 text-[13px] rounded-md border border-[#CBCBCB]
                                placeholder-[#CBCBCB] focus:outline-none focus:ring-1
                                focus:ring-[#6C25FF] focus:border-[#6C25FF]
                                ${loading ? "bg-gray-100 cursor-not-allowed" : ""}
                            `}
                        />
                    </div>

                    <div className="relative w-full">
                        <label
                            className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-[13px] font-medium text-[#6C25FF]"
                        >
                            Email Address<span className="text-red-500">*</span>
                        </label>
                        <input
                            name="email"
                            type="email"
                            placeholder="Enter email address"
                            value={form.email}
                            required
                            onChange={handleChange}
                            className={`w-full px-4 py-2 sm:py-3 text-[13px] rounded-md border border-[#CBCBCB]
                                placeholder-[#CBCBCB] focus:outline-none focus:ring-1
                                focus:ring-[#6C25FF] focus:border-[#6C25FF]
                                ${loading ? "bg-gray-100 cursor-not-allowed" : ""}
                            `}
                        />
                    </div>

                    <div className="relative w-full">
                        <label
                            className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-[13px] font-medium text-[#6C25FF]"
                        >
                            Password<span className="text-red-500">*</span>
                        </label>
                        <input
                            name="password"
                            type="password"
                            placeholder="Enter password"
                            value={form.password}
                            required
                            onChange={handleChange}
                            className={`w-full px-4 py-2 sm:py-3 text-[13px] rounded-md border border-[#CBCBCB]
                                placeholder-[#CBCBCB] focus:outline-none focus:ring-1
                                focus:ring-[#6C25FF] focus:border-[#6C25FF]
                                ${loading ? "bg-gray-100 cursor-not-allowed" : ""}
                            `}
                        />
                    </div>

                    <div className="relative w-full">
                        <label
                            className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-[13px] font-medium text-[#6C25FF]"
                        >
                            Company name
                        </label>
                        <input
                            name="companyName"
                            type="text"
                            placeholder="Enter company name"
                            value={form.companyName}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 sm:py-3 text-[13px] rounded-md border border-[#CBCBCB]
                                placeholder-[#CBCBCB] focus:outline-none focus:ring-1
                                focus:ring-[#6C25FF] focus:border-[#6C25FF]
                                ${loading ? "bg-gray-100 cursor-not-allowed" : ""}
                            `}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[13px] text-[#1D2226]">
                            Are you an agency?<span className="text-red-500">*</span>
                        </label>

                        <div className="flex items-center gap-6">
                            {/* Yes */}
                            <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value="yes"
                                    checked={form.isAgency === true}
                                    onChange={() =>
                                        setForm((prev) => ({ ...prev, isAgency: true }))
                                    }
                                    className="accent-[#6C25FF]"
                                />
                                Yes
                            </label>

                            {/* No */}
                            <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value="no"
                                    checked={form.isAgency === false}
                                    onChange={() =>
                                        setForm((prev) => ({ ...prev, isAgency: false }))
                                    }
                                    className="accent-[#6C25FF]"
                                />
                                No
                            </label>
                        </div>
                    </div>
                </div>

                <div>
                    <input
                        type="submit"
                        value="Create Account"
                        className={`w-full text-white text-center rounded-md py-2 sm:py-3 cursor-pointer
                            ${loading ? "bg-gray-500 pointer-events-none" : "bg-[#6C25FF]"}
                        `}
                    />
                </div>
            </form>

        </div >
    )
}

export default Page