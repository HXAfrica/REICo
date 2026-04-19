import RegForm from "./RegForm";

export default function RegCTA() {
    return (
        <div className="relative flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-20 py-16 px-6 md:px-16  text-[13px] text-gray-500 ">
            <div className="flex flex-col gap-4 max-md:items-center justify-center max-md:text-center max-w-100">

                <h2 className="text-8xl text-shadow bg-clip-text text-transparent bg-linear-to-r from-green-500 via-lime-500 to-lime-400 text-center font-extrabold">Start Here</h2>
                <p className="text-lg text-gray-500/90 text-center mt-3">Please tell us about yourself and your interests</p>

            </div>
            <div className="flex flex-col max-md:items-center max-md:text-center justify-center gap-2 items-center">
                <RegForm />
            </div>
        </div>
    )
}