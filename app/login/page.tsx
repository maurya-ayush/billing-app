import LoginForm from "@/components/forms/LoginForm";
import { validateRequest } from "@/lib/auth";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function Login() {
  const { user } = await validateRequest();
	if (user?.role === "ADMIN") {
		return redirect("/admin/dashboard");
	}
  if (user?.role === "USER") {
    return redirect("/user/dashboard");
  }
  return (
    <div className=" flex h-screen max-h-screen items-center justify-center ">
      <section className=" remove-scrollbar container my-auto">
        <div className=" sub-container max-w-[496px]">
          <Image 
            src="/assets/icons/logo-full.svg"
            height={1000}
            width={1000}
            alt="patient"
            className="mb-12 h-10 w-fit"
          />

          <LoginForm />

          <p className=" flex justify-center items-center py-2">Don&apos;t have an account?<a href="/signup" className="text-blue-500 px-2">Create an Account</a></p>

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
