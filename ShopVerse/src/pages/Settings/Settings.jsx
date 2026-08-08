import Container from "../../components/common/Container";

import ProfileSidebar from "../../components/profile/ProfileSidebar";
import ProfileForm from "../../components/profile/ProfileForm";
import ChangePassword from "../../components/profile/ChangePassword";
import AddressCard from "../../components/profile/AddressCard";

const Settings = () => {
  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>

        <div className="grid gap-8 lg:grid-cols-12">

          <div className="lg:col-span-3">
            <ProfileSidebar />
          </div>

          <div className="space-y-8 lg:col-span-9">

            <ProfileForm />

            <ChangePassword />

            <AddressCard />

          </div>

        </div>

      </Container>
    </section>
  );
};

export default Settings;