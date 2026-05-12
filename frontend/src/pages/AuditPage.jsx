import Navbar from "../components/Navbar";
import AuditWizard from "../components/AuditWizard";

export default function AuditPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5]">

      <Navbar showHomeButton={true} />

      <div className="pt-28">
        <AuditWizard />
      </div>

    </div>
  );
}