import {FormData} from "../pages/ServiceRequest"

export interface WSMessage {
  action: "postServiceRequest" | "getServiceRequests";
//   Are we using two properties fir FormData?
  data?: FormData;
  serviceRequest?: FormData
  serviceRequestId?: string;
  error?: string;
}
