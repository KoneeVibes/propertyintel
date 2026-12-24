import { api } from "@/lib/api";
import { SearchValues } from "@/schemas/search";
import { CaseResponse, Case } from "@/types/case";

export async function addCase(values: SearchValues): Promise<Case> {
  const fd = new FormData();

  fd.append("source", "website");
  fd.append("applicantName", values.applicantName);
  fd.append("applicantEmail", values.email);
  fd.append("applicantPhone", values.phone);
  fd.append("propertyCity", values.city);
  fd.append("propertyState", values.state);
  fd.append("propertyLGA", values.lga);
  fd.append("propertyAddress", values.address);
  fd.append("propertyType", values.propertyType);
  fd.append("createAccount", String(values.createAccount));

  values.purposeInquiry.forEach((p) => fd.append("inquiryPurpose", p));
  values.titleClaims.forEach((t) => fd.append("propertyTitleType", t));

  values.surveyPlan.forEach((f) => fd.append("propertySurveyPlan", f));
  values.titleDocument.forEach((f) => fd.append("propertyTitleDocument", f));

  const { data } = await api.post<CaseResponse>("/case", fd);
  if (data.status !== "success") {
    throw new Error(data.message);
  }

  return data.data;
}
