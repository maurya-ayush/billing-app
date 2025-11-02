"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Form } from "@/components/ui/form"
import CustomFormField, { FormFieldType } from "../CustomFormField"
import SubmitButton from "../SubmitButton"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { LoginFormValidation } from "@/lib/validation"
import { loginUser } from "@/lib/actions/user.actions"

const LoginForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false)
  
  // 1. Define your form.
  const form = useForm<z.infer<typeof LoginFormValidation>>({
    resolver: zodResolver(LoginFormValidation),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  // 2. Define a submit handler.
  async function onSubmit({ email, password }: z.infer<typeof LoginFormValidation>) {
    setIsLoading(true);

    try {
      const userData = {
        email,
        password,
      };
      // @ts-ignore
      const user = await loginUser(userData);
      console.log("User:", user);
      // @ts-ignore
      if (user && user.role === "ADMIN") {
        router.push("/admin/dashboard");
      }
      if (user && user.role === "USER") {
        router.push("/user/dashboard");
      }
    } catch (error) {
      console.log("Error login user:", error);
    } 
    setIsLoading(false);
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex-1">
        <section className=" mb-12 sapce-y-4 ">
          <h1 className=" text-3xl header">Hi there 👋</h1>
          <p className=" text-dark-700 ">Billing Website Login</p>
        </section>

        <CustomFormField
          fieldType={FormFieldType.INPUT}
          control={form.control}
          name="email"
          label="Email"
          placeholder="johndoe@example.com"
          iconSrc="/assets/icons/email.svg"
          iconAlt="email"
        />

        <CustomFormField
          fieldType={FormFieldType.INPUT}
          control={form.control}
          name="password"
          label="Password"
          placeholder="********"
        />

        <SubmitButton isLoading={isLoading}>
          Login
        </SubmitButton>
      </form>
    </Form>
  )
}

export default LoginForm