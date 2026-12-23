import { ChoiceOption } from "../_components/fields/ChoiceGroup";

export const propertyOptions: ChoiceOption[] = [
  { value: "Land", label: "Land", hint: "Undeveloped" },
  { value: "Building", label: "Building", hint: "Residential" },
  { value: "Commercial", label: "Commercial", hint: "Office / retail" },
];

export const titleClaimOptions: ChoiceOption[] = [
  { value: "Certificate of Occupancy", label: "Certificate of Occupancy" },
  { value: "Right of Occupancy", label: "Right of occupancy" },
  { value: "Deed of Assignment", label: "Deed of Assignment" },
  { value: "Power of Attorney", label: "Power of Attorney" },
  { value: "Not sure / seller hasn't said", label: "Not sure / seller hasn't said" },
];





export const enquiryOptions: ChoiceOption[] = [
  { value: "Due Diligence", label: "Due Diligence", hint: "Verify ownership and property documents" },
  { value: "Physical Inspection", label: "Physical Inspection", hint: "Verify the property's physical condition and details" },
];
