import {type Status} from "@prisma/client";

export const JobFormDefaultValues = {
  clientName: "",
  clientPhone: "",
  title: "",
  jobType: "",
  description: "",
  schedule: new Date(Date.now()),
  address: "",
  jobStatus: "ASSIGNMENT" as Status,
  onSiteName: "",
  onSitePhone: "",
  onSiteEmail: "",
  teamMembers: [{
    name: "",
    email: "",
    phone: ""
  }],
}

export const JobStatus = ["ASSIGNMENT", "CLIENT_OUT_OF_OFFICE", "ORGANIATION_HOLIDAY", "NOT_AVAILABLE_FOR_JOB", "CANCELED", "COMPLETED"];