import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import Container from "../../components/common/Container";

const Contact = () => {
  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold">
              Contact Us
            </h1>

            <p className="mt-4 text-slate-600">
              We'd love to hear from you.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="rounded-3xl bg-white p-8 shadow"
            >
              <div className="mb-8 flex gap-4">
                <Mail className="text-blue-600" />

                <div>
                  <h3 className="font-bold">Email</h3>

                  <p>support@shopverse.com</p>
                </div>
              </div>

              <div className="mb-8 flex gap-4">
                <Phone className="text-blue-600" />

                <div>
                  <h3 className="font-bold">Phone</h3>

                  <p>+91 9876543210</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-blue-600" />

                <div>
                  <h3 className="font-bold">Address</h3>

                  <p>Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="rounded-3xl bg-white p-8 shadow"
            >
              <input
                type="text"
                placeholder="Full Name"
                className="mb-5 w-full rounded-xl border p-4 outline-none"
              />

              <input
                type="email"
                placeholder="Email"
                className="mb-5 w-full rounded-xl border p-4 outline-none"
              />

              <input
                type="text"
                placeholder="Subject"
                className="mb-5 w-full rounded-xl border p-4 outline-none"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="mb-6 w-full rounded-xl border p-4 outline-none"
              />

              <button
                className="
                  w-full
                  rounded-xl
                  bg-blue-600
                  py-4
                  font-semibold
                  text-white
                  transition
                  hover:bg-blue-700
                "
              >
                Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </Container>
    </section>
  );
};  

export default Contact;