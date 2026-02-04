import Image from 'next/image'
import React from 'react'

function Page() {
    return (
        <div className='page-fade-in w-93.75 mx-auto h-screen bg-[#F7F8F9] flex flex-col gap-5'>
            <div className="bg-white p-5">
                <h1 className="text-[18px] text-[#1D2226]">
                    Account Settings
                </h1>
            </div>


            <div className="w-full flex flex-col gap-5 bg-gray-50 border-b border-dashed border-gray-400 p-5">

                <div className="flex gap-5">
                    <Image
                        src="/profile.png"
                        width={76}
                        height={76}
                        alt='img'
                        className='rounded-full'
                    />
                    <div>
                        <p className='text-[15px] text-[#1D2226] font-medium'>Marry Doe</p>
                        <p className='text-[#1D2226] text-sm'>Marry@gmail.com</p>
                    </div>
                </div>

                <p className='text-sm text-[#1D2226]'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing
                    elit. Dolores, aspernatur quibusdam? Molestias labore
                    ad eum. Repellat, nesciunt impedit. Unde, natus id. Delectus
                </p>
            </div>
        </div>
    )
}

export default Page