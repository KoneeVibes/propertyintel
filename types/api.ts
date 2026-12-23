
export interface ApiSuccess<T> {
  status: "success";
  message?: string;
  data: T
}

export interface ApiFailure {
  status: "fail",
  message: string;

}


export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;