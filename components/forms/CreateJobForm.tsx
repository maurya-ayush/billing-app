"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Form, FormControl } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { SelectItem } from "@/components/ui/select";
import "react-datepicker/dist/react-datepicker.css";
import "react-phone-number-input/style.css";
import CustomFormField, { FormFieldType } from "../CustomFormField";
import SubmitButton from "../SubmitButton";
import { JobFormValidation } from "@/lib/validation";
import { JobFormDefaultValues, JobStatus } from "@/constants";
import Status from "@prisma/client"


const CreateJobForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [teamMembers, setTeamMembers] = useState([
    { userId: "1", name: "Alice Smith", phone:"+91 72086 52578", imageUrl: "/assets/icons/user.svg" },
    { userId: "2", name: "Bob Johnson", phone:"+91 72086 52578", imageUrl: "/assets/icons/user.svg" },
    { userId: "3", name: "Charlie Brown", phone:"+91 72086 52578", imageUrl: "/assets/icons/user.svg" },
  ]);

  const form = useForm<z.infer<typeof JobFormValidation>>({
    resolver: zodResolver(JobFormValidation),
    defaultValues: {
      ...JobFormDefaultValues,
    },
  });

  const onSubmit = async (values: z.infer<typeof JobFormValidation>) => {
    setIsLoading(true);
    try {
      console.log("Form Values:", values);
    } catch (error) {
      console.error("Error creating job:", error);
    }
    setIsLoading(false);
  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 flex-1"
      >
        <section className="space-y-2">
          <h1 className="header">Create a New Job</h1>
          <p className="text-dark-700">Fill in the detauls about the Job</p>
        </section>

        <section className="space-y-3">
          <div className="mb-9 space-y-1">
            <h2 className="sub-header">Job Details</h2>
          </div>

          {/* NAME */}

          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="clientName"
              label="Client Name"
              placeholder="John Doe"
              iconSrc="/assets/icons/user.svg"
              iconAlt="user"
            />

            <CustomFormField
              fieldType={FormFieldType.PHONE_INPUT}
              control={form.control}
              name="clientPhone"
              label="Client Phone Number"
              placeholder="(555) 123-4567"
            />

            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="clientEmail"
              label="Client Email"
              placeholder="johndoe@gmail.com"
              iconSrc="/assets/icons/email.svg"
              iconAlt="email"
            />
          </div>

          {/* EMAIL & PHONE */}
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
            fieldType={FormFieldType.INPUT}
            control={form.control}
            name="title"
            label="Title"
            placeholder="Google N. America"
            iconSrc="/assets/icons/user.svg"
            iconAlt="user"
            />
            
            <CustomFormField
            fieldType={FormFieldType.INPUT}
            control={form.control}
            name="jobType"
            label="Job Type"
            placeholder="VRI"
            />

            <CustomFormField
              fieldType={FormFieldType.DATEPICKER}
              control={form.control}
              name="schedule"
              label="Schedule"
            />
          </div>

          {/* BirthDate & Gender */}
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="adress"
              label="Address"
            />

            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="description"
              label="Description"
            />
          </div>

          {/* Address & Occupation */}
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="onsiteName"
              label="Onsite Name"
              placeholder="John Doe"
            />

            <CustomFormField
              fieldType={FormFieldType.PHONE_INPUT}
              control={form.control}
              name="onsitePhone"
              label="Onsite Phone Number"
              placeholder="(555) 123-4567"
            />

            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="onsiteEmail"
              label="Onsite Email"
              placeholder="johndoe@gmail.com"
              iconSrc="/assets/icons/email.svg"
              iconAlt="email"
            />
          </div>

          {/* Emergency Contact Name & Emergency Contact Number */}
          {/* <div className="flex flex-col gap-6 xl:flex-row"> */}
            

            {/* <CustomFormField
              fieldType={FormFieldType.PHONE_INPUT}
              control={form.control}
              name="emergencyContactNumber"
              label="Emergency Contact Number"
              placeholder="(555) 123-4567"
            /> */}
          {/* </div> */}
        </section>

        <section className="space-y-6">
          <div className="mb-9 space-y-1">
            <h2 className="sub-header">Assign a User</h2>
          </div>

          {/* PRIMARY CARE PHYSICIAN */}
          {/* <CustomFormField
            fieldType={FormFieldType.MULTI_SELECT}
            control={form.control}
            name="interpreterTeam"
            label="Assign Team Members"
            placeholder="Select Team Members"
          >
            {teamMembers.map((member) => (
              <SelectItem key={member.userId} value={JSON.stringify(member)}>
                <div className="flex cursor-pointer items-center gap-2">
                  <Image
                    src={member.imageUrl}
                    height={40}
                    width={40}
                    alt={member.name}
                    className="rounded-full border border-dark-500"
                  />
                  <p>{member.name}</p>
                </div>
              </SelectItem>
            ))}
          </CustomFormField> */}

          <CustomFormField
            fieldType={FormFieldType.SKELETON}
            control={form.control}
            name="jobStatus"
            label="Job Status"
            renderSkeleton={(field) => (
              <FormControl>
                <RadioGroup
                  className="flex h-11 gap-6 xl:justify-between"
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  {JobStatus.map((option, i) => (
                    <div key={option + i} className="radio-group">
                      <RadioGroupItem value={option} id={option} />
                      <Label htmlFor={option} className="cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
            )}
          />
        </section>

        <SubmitButton isLoading={isLoading}>Submit and Continue</SubmitButton>
      </form>
    </Form>
  )
}

export default CreateJobForm