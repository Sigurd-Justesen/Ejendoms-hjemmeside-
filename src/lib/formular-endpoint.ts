import { ER_WEBHOTEL } from "@/lib/webhotel-flag";

export function formularEndpoint(slags: "kontakt" | "leje"): string {
  if (ER_WEBHOTEL) {
    return slags === "kontakt" ? "/api/kontakt.php" : "/api/leje.php";
  }
  return slags === "kontakt" ? "/api/henvendelser" : "/api/leje";
}
