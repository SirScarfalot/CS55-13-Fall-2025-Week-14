import { getTradePostData } from "../../lib/data";

export default async function handler(idReq){
  returnable = await getTradePostData(idReq);
  return returnable;
}