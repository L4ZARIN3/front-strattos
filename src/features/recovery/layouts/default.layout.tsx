import { Outlet } from "@tanstack/react-router";
import Card from "../../../shared/components/Card";
import PageContainer from "../../../shared/components/PageContainer";
import React from "react";

function RecoveryPasswordLayout() {
  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-slate-50 to-slate-100">
        <Card className="w-full max-w-md p-6 shadow-lg border-t-4 border-t-blue-600">
          <Outlet />
        </Card>
      </div>
    </PageContainer>
  );
}
export default React.memo(RecoveryPasswordLayout);
