"use client";
import Link from "next/link";
import { useState } from "react";

const SignIn = () => {
  const [showPass, setShowPass] = useState(false);
  return (
    <main className="nftg-content-two">
      <section className="authentication pt-60 pb-120 fade-wrapper">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12">
              <div className="authentication__wrapper text-center" style={{ maxWidth: "100%" }}>
                <div className="mb-55">
                  <h2 className="title-lg fw-8 stroked-text transform-none title-animation mt-8">HELLO !</h2>
                  <p className="text-xl text-alter mt-12">클럽에 오신걸 환영합니다. 당신의 앞날을 응원합니다</p>
                </div>
                <div className="authentication__inner">
                  <div className="custom-tab">
                    <form action="#" method="post">
                      <div className="input-single">
                        <label htmlFor="userEmail">아이디</label>
                        <div className="ic-group">
                          <input type="email" name="user-email" id="userEmail" placeholder="이메일을 입력하세요" required />
                          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                            <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                          </svg>
                          <i className="ti ti-mail"></i>
                        </div>
                      </div>
                      <div className="input-single mb-0">
                        <label htmlFor="userPassword">비밀번호</label>
                        <div className="ic-group pass">
                          <i className="ti ti-key"></i>
                          <i className={`ti ti-eye-off show-pass ${showPass ? "show-pass-active" : ""}`} onClick={() => setShowPass(!showPass)}></i>
                          <input type={`${showPass ? "text" : "password"}`} name="user-Password" id="userPassword" placeholder="비밀번호를 입력하세요" required />
                          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                            <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                          </svg>
                        </div>
                        <p className="text-end">
                          <Link href="/contact-us" style={{ fontSize: "14px" }}>비밀번호를 잊으셨나요?</Link>
                        </p>
                      </div>
                      <div className="btn-wrapper mt-40">
                        <button className="btn--secondary" aria-label="로그인" title="로그인">
                          로그인{" "}
                        </button>
                      </div>
                    </form>
                  </div>
                  <div className="mt-60 h-a text-start">
                    <p className="mt-8">
                      계정이 없으신가요? <Link href="/sign-up">회원가입</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SignIn;
