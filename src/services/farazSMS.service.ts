
import configs from "../configENV";

async function sendSMS(otpCode: string, phone: string) {
  const response = await fetch(
    "https://api.iranpayamak.com/ws/v1/sms/pattern",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Api-Key": configs.farazSMS.apiKey,
      },
      body: JSON.stringify({
        code: configs.farazSMS.patternCode,
        recipient: phone,
        attributes: {
          "verification-code": otpCode,
        },
        line_number: configs.farazSMS.formNum,
        number_format: "english",
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      `FarazSMS API Error: ${JSON.stringify(result)}`
    );
  }

  return result;
}

export default sendSMS;
