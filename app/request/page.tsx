import React from "react";
import { RequestInfoPanel } from "@/app/components/request/RequestInfoPanel";
import { RequestForm } from "@/app/components/request/RequestForm";

const RequestProductPage = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <RequestInfoPanel />
        <RequestForm />
      </div>
    </section>
  );
};

export default RequestProductPage;
