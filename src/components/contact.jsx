import { ParallaxLayer } from "@react-spring/parallax";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { MdLocationPin } from "react-icons/md";
import { BsTelephoneFill } from "react-icons/bs";
import { FaInstagram, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import { SiGmail, SiHashnode } from "react-icons/si";
import { useAnimation, useInView, motion } from "framer-motion";
import { useEffect } from "react";

const Contact = () => {
  const form = useRef();
  const [send, setSend] = useState({
    success: false,
    message: "Message send successfully",
  });
  const [show, setShow] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ayxijg5",
        "template_3e3ozrf",
        form.current,
        "pSNC5wCYBVuH7dQch"
      )
      .then(
        (result) => {
          setShow(true);
          setSend({ success: true, message: "Message send successfully" });
          setTimeout(() => {
            setShow(false);
          }, 1300);
        },
        (error) => {
          console.log(error.text);
          setShow(true);
          setSend({ success: false, message: "Something went Wrong!" });
          setTimeout(() => {
            setShow(false);
          }, 1300);
        }
      );
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3, once: true });
  const animateH1 = useAnimation();
  const animateDiv = useAnimation();
  const animateForm = useAnimation();
  const animateLinks = useAnimation();

  useEffect(() => {
    if (isInView) {
      animateH1.start({
        opacity: 1,
        transition: {
          duration: 0.5,
        },
      });
      animateDiv.start({
        x: 0,
        transition: {
          duration: 0.4,
        },
      });
      animateForm.start({
        x: 0,
        transition: {
          duration: 0.4,
        },
      });
      animateLinks.start({
        y: 0,
        transition: {
          duration: 0.6,
        },
      });
    }
    if (!isInView) {
      animateH1.start({
        opacity: 0,
      });
      animateDiv.start({
        x: "-100vw",
      });
      animateForm.start({
        x: "100vw",
      });
      animateLinks.start({
        y: "100vh",
      });
    }
  }, [isInView]);

  return (
    <ParallaxLayer className="w-[100vw] h-[100vh] bg-[#09082E]" offset={4}>
      <div className="w-[100vw] h-[100vh]" id="contacts" ref={ref}>
        <section className="relative z-10 overflow-hidden py-8 lg:py-10">
          <div className="container mx-auto">
            <div className="flex flex-col sm:flex-row items-center lg:justify-between w-full h-full">
              <div className="w-full px-4 lg:w-1/2 xl:w-1/2 flex sm:block justify-between">
                <div className="mb-4 max-w-[570px] lg:mb-0 flex flex-col">
                  <motion.span
                    className="font-merriweather text-2xl sm:text-4xl text-white mb-2 sm:mb-6 block font-bold"
                    animate={animateH1}
                  >
                    Contact Me
                  </motion.span>
                  <motion.div
                    className="mb-2 ml-2 sm:ml-6 flex items-center w-full max-w-[370px]"
                    animate={animateDiv}
                  >
                    <div className="bg-primary text-primary mr-6 flex h-[35px] w-full max-w-[35px] items-center justify-center overflow-hidden rounded bg-gray-200 text-gray-700 sm:h-[45px] sm:max-w-[45px] shadow-md shadow-blue-400">
                      <MdLocationPin className="text-xl sm:text-2xl" />
                    </div>
                    <div className="w-full">
                      <h4 className="text-dark mb-1 md:text-[22px] font-semibold font-rubik text-gray-200">
                        My Location
                      </h4>
                      <p className="text-body-color sm:text-base font-roboto text-sm text-white">
                        Bhubaneswar,Odisha,India
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    className="mb-2 ml-2 sm:ml-6 flex w-full items-center max-w-[370px]"
                    animate={animateDiv}
                  >
                    <div className="bg-primary text-primary mr-6 flex h-[35px] w-full max-w-[35px] items-center justify-center overflow-hidden rounded bg-gray-200 text-gray-700 sm:h-[45px] sm:max-w-[45px] shadow-md shadow-blue-400">
                      <BsTelephoneFill className="text-xl sm:text-2xl" />
                    </div>
                    <div className="w-full">
                      <h4 className="text-dark mb-1 md:text-[22px] font-semibold font-rubik text-gray-200">
                        Phone Number
                      </h4>
                      <p className="text-body-color sm:text-base font-roboto text-sm text-white">
                        8260930315
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    className="mb-2 ml-2 sm:ml-6 flex items-center w-full max-w-[370px]"
                    animate={animateDiv}
                  >
                    <div className="bg-primary text-primary mr-6 flex h-[35px] w-full max-w-[35px] items-center justify-center overflow-hidden rounded bg-gray-200 text-gray-700 sm:h-[45px] sm:max-w-[45px] shadow-md shadow-blue-400">
                      <SiGmail className="text-xl sm:text-2xl" />
                    </div>
                    <div className="w-full">
                      <h4 className="text-dark mb-1 md:text-[22px] font-semibold font-rubik text-gray-200">
                        Email Address
                      </h4>
                      <p className="text-body-color text-sm sm:text-base font-roboto text-white">
                        majhi2723@gmail.com
                      </p>
                    </div>
                  </motion.div>
                </div>
                <motion.div
                  className="flex flex-col sm:flex-row items-center justify-end text-white space-y-2 sm:space-y-0 mt-3 ml-4 sm:w-2/3 lg:w-1/2 sm:justify-between sm:text-xl mb-2 sm:space-x-2"
                  animate={animateLinks}
                >
                  <p className="hidden ml-2 sm:block text-">My Socials:</p>
                  <a
                    href="https://github.com/aditya-majhi"
                    rel="noopener"
                    target="_blank"
                  >
                    <FaGithub className="hover:text-gray-400 hover:cursor-pointer" />
                  </a>
                  <a
                    href="https://twitter.com/1Adityamajhi"
                    rel="noopener"
                    target="_blank"
                  >
                    <FaTwitter className="hover:text-sky-500 hover:cursor-pointer" />
                  </a>
                  <a
                    href="https://developeradi.hashnode.dev/"
                    rel="noopener"
                    target="_blank"
                  >
                    <SiHashnode className="hover:text-[#1338BE] hover:cursor-pointer" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/aditya-majhi-936674220"
                    rel="noopener"
                    target="_blank"
                  >
                    <FaLinkedin className="hover:text-blue-600 hover:cursor-pointer rounded-sm hover:bg-white" />
                  </a>
                  <a>
                    <FaInstagram className="hover:text-pink-500 hover:cursor-pointer" />
                  </a>
                </motion.div>
              </div>

              <div className="w-full px-4 lg:w-1/2 xl:w-5/12 sm:mt-4">
                <motion.h1
                  className="text-xl font-semibold hidden sm:block mt-3 mb-2 uppercase text-white font-merriweather"
                  animate={animateH1}
                >
                  get in touch with me
                </motion.h1>
                <motion.div
                  className="relative rounded-lg bg-white p-4 shadow-blue-900 shadow-lg sm:p-12"
                  animate={animateForm}
                >
                  <form ref={form} onSubmit={sendEmail}>
                    <div className="mb-2">
                      <input
                        type="text"
                        name="user_name"
                        placeholder="Your Name"
                        className="border-[f0f0f0] focus:border-primary w-full rounded border py-2 px-[14px] text-base outline-none focus-visible:shadow-none"
                      />
                    </div>
                    <div className="mb-2">
                      <input
                        type="email"
                        name="user_email"
                        placeholder="Your Email"
                        className="border-[f0f0f0] focus:border-primary w-full rounded border py-2 px-[14px] text-base outline-none focus-visible:shadow-none"
                      />
                    </div>
                    <div className="mb-2">
                      <textarea
                        rows="6"
                        name="message"
                        placeholder="Your Message"
                        className="border-[f0f0f0] focus:border-primary w-full h-17 resize-none rounded border py-2 px-[14px] text-base outline-none focus-visible:shadow-none"
                      ></textarea>
                    </div>
                    <div>
                      {show && (
                        <span
                          className={`${
                            send?.success ? "text-green-700" : "text-red-700"
                          }`}
                        >
                          {send?.message}
                        </span>
                      )}
                      <input
                        type="submit"
                        className="bg-primary border-primary w-full rounded border p-3 font-merriweather font-bold uppercase bg-gray-400 transition hover:bg-opacity-90"
                        value="send"
                      />
                    </div>
                  </form>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ParallaxLayer>
  );
};

export default Contact;
