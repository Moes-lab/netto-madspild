"use client";
// Swagger UI: viser og afprøver API'et ud fra public/openapi.yaml.
import Script from "next/script";

export default function ApiDocs() {
  return (
    <>
      <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
      <div id="swagger" />
      <Script
        src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"
        strategy="afterInteractive"
        onReady={() => {
          // @ts-expect-error SwaggerUIBundle kommer fra scriptet ovenfor
          window.SwaggerUIBundle({ url: "/openapi.yaml", dom_id: "#swagger" });
        }}
      />
    </>
  );
}
