import SignUpForm from "@/components/forms/SignupForm";
import Image from "next/image";

export default async function SignUp() {
  return (
    <div className=" flex h-screen max-h-screen ">
      <section className=" remove-scrollbar container my-auto ">
        <div className=" sub-container max-w-[496px]">
          <Image 
            src="/assets/icons/logo-full.svg"
            height={1000}
            width={1000}
            alt="patient"
            className="mb-12 h-10 w-fit"
          />

          <SignUpForm />

          <p className=" flex justify-center items-center py-2">Have an account!<a href="/login" className="text-blue-500 px-2">Login</a></p>

          <div className="text-14-regular mt-20 flex justify-between ">
            <p className="justify-items-end text-dark-600 xl:text-left">
              © 2024 AdVance Interpreting
            </p>
            {/* <Link href='/?admin=true' className="text-green-500">
              Admin
            </Link> */}
          </div>
        </div>
      </section>
    </div>
  );
}
