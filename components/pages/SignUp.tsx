"use client";
import Link from "next/link";
import { useState } from "react";

const SignUpPage = () => {
  const [showPass, setShowPass] = useState(false);
  const [showPassConfirm, setShowPassConfirm] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [sentCode, setSentCode] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const hasInvalidChars = /[^ㄱ-ㅎ가-힣]/.test(value);

    // 한글만 허용하고 최대 10자로 제한
    const koreanOnly = value.replace(/[^ㄱ-ㅎ가-힣]/g, "");

    if (hasInvalidChars) {
      setNameError("한글만 입력 가능합니다");
    } else if (value.length > 10) {
      setNameError("이름은 최대 10자까지 입력 가능합니다");
    } else {
      setNameError("");
    }

    if (koreanOnly.length <= 10) {
      setName(koreanOnly);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);

    if (value && !validateEmail(value)) {
      setEmailError("올바른 이메일 형식이 아닙니다");
    } else {
      setEmailError("");
    }
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/[^0-9]/g, "");
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  const handleSendCode = () => {
    const numbers = phoneNumber.replace(/[^0-9]/g, "");
    if (numbers.length < 10) {
      alert("올바른 전화번호를 입력하세요");
      return;
    }
    // 실제로는 서버에서 인증번호를 전송하지만, 여기서는 랜덤 6자리 숫자 생성
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setSentCode(code);
    setIsCodeSent(true);
    alert(`인증번호가 전송되었습니다: ${code}`); // 실제로는 SMS로 전송
  };

  const handleVerifyCode = () => {
    if (verificationCode === sentCode) {
      setIsVerified(true);
      alert("인증이 완료되었습니다!");
    } else {
      alert("인증번호가 일치하지 않습니다");
    }
  };

  return (
    <main className="nftg-content-two">
      {/* <!-- ==== authentication section start ==== --> */}
      <section className="authentication pt-60 pb-120 fade-wrapper">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12">
              <div className="authentication__wrapper text-center" style={{ maxWidth: "100%" }}>
                <div className="mb-55">
                  <h2 className="title-lg fw-8 stroked-text transform-none title-animation">HELLO !</h2>
                  <p className="text-xl mt-12 text-alter">클럽 가입을 환영합니다 !</p>
                </div>
                <div className="authentication__inner">
                  <div className="custom-tab">
                    <form action="#" method="post" onSubmit={(e) => {
                      e.preventDefault();
                      if (!isVerified) {
                        alert("전화번호 인증을 완료해주세요");
                        return;
                      }
                      if (!validateEmail(email)) {
                        alert("올바른 이메일 형식을 입력해주세요");
                        return;
                      }
                      // 회원가입 처리
                      alert("회원가입이 완료되었습니다!");
                    }}>
                      <div className="input-single">
                        <label htmlFor="userName">이름</label>
                        <div className="ic-group">
                          <input
                            type="text"
                            name="user-name"
                            id="userName"
                            placeholder="이름을 입력하세요"
                            value={name}
                            onChange={handleNameChange}
                            required
                            maxLength={10}
                            style={nameError ? { borderColor: "#ff4444" } : {}}
                          />
                          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                            <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                          </svg>
                          <i className="ti ti-user"></i>
                        </div>
                        {nameError && (
                          <p className="text-start" style={{ fontSize: "14px", color: "#ff4444", marginTop: "8px" }}>
                            {nameError}
                          </p>
                        )}
                      </div>
                      <div className="input-single">
                        <label htmlFor="userPhone">전화번호</label>
                        <div className="ic-group" style={{ position: "relative" }}>
                          <input
                            type="tel"
                            name="user-phone"
                            id="userPhone"
                            placeholder="전화번호를 입력하세요"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
                            disabled={isVerified}
                            required
                            maxLength={13}
                          />
                          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                            <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                          </svg>
                          <i className="ti ti-phone"></i>
                          {!isVerified && (
                            <button
                              type="button"
                              onClick={handleSendCode}
                              style={{
                                position: "absolute",
                                right: "50px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                padding: "6px 12px",
                                backgroundColor: "#45f882",
                                color: "#000",
                                border: "1px solid #45f882",
                                borderRadius: "4px",
                                cursor: "pointer",
                                fontSize: "14px",
                                fontWeight: "600",
                                zIndex: 10,
                                whiteSpace: "nowrap"
                              }}
                            >
                              {isCodeSent ? "재전송" : "전송"}
                            </button>
                          )}
                          {isVerified && (
                            <span style={{
                              position: "absolute",
                              right: "15px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              color: "#45f882",
                              fontSize: "14px",
                              fontWeight: "500",
                              zIndex: 10
                            }}>
                              ✓ 인증완료
                            </span>
                          )}
                        </div>
                      </div>
                      {isCodeSent && !isVerified && (
                        <div className="input-single">
                          <label htmlFor="verificationCode">인증번호</label>
                          <div className="ic-group" style={{ position: "relative" }}>
                            <input
                              type="text"
                              name="verification-code"
                              id="verificationCode"
                              placeholder="인증번호 6자리를 입력하세요"
                              value={verificationCode}
                              onChange={(e) => setVerificationCode(e.target.value.replace(/[^0-9]/g, ""))}
                              maxLength={6}
                            />
                            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                              <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                            </svg>
                            <i className="ti ti-shield-check"></i>
                            <button
                              type="button"
                              onClick={handleVerifyCode}
                              style={{
                                position: "absolute",
                                right: "50px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                padding: "6px 12px",
                                backgroundColor: "#45f882",
                                color: "#000",
                                border: "1px solid #45f882",
                                borderRadius: "4px",
                                cursor: "pointer",
                                fontSize: "14px",
                                fontWeight: "600",
                                zIndex: 10,
                                whiteSpace: "nowrap"
                              }}
                            >
                              확인
                            </button>
                          </div>
                        </div>
                      )}
                      <div className="input-single">
                        <label htmlFor="userEmailc">아이디</label>
                        <div className="ic-group">
                          <input
                            type="email"
                            name="user-emailc"
                            id="userEmailc"
                            placeholder="이메일을 입력하세요"
                            value={email}
                            onChange={handleEmailChange}
                            required
                            style={emailError ? { borderColor: "#ff4444" } : {}}
                          />
                          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                            <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                          </svg>
                          <i className="ti ti-mail"></i>
                        </div>
                        {emailError ? (
                          <p className="text-start" style={{ fontSize: "14px", color: "#ff4444", marginTop: "8px" }}>
                            {emailError}
                          </p>
                        ) : (
                          <p className="text-start" style={{ fontSize: "14px", color: "#ffffffb3", marginTop: "8px" }}>
                            * 이메일이 아이디로 사용됩니다
                          </p>
                        )}
                      </div>
                      <div className="input-single">
                        <label htmlFor="userPasswordc">비밀번호</label>
                        <div className="ic-group pass">
                          <i className="ti ti-key"></i>
                          <i className={`ti  show-pass ${showPass ? "ti-eye" : "ti-eye-off"}`} onClick={() => setShowPass(!showPass)}></i>
                          <input type={showPass ? "text" : "password"} name="user-Passwordc" id="userPasswordc" placeholder="비밀번호를 입력하세요" required />
                          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                            <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                          </svg>
                        </div>
                      </div>
                      <div className="input-single mb-0">
                        <label htmlFor="userPasswordCon">비밀번호 확인</label>
                        <div className="ic-group pass">
                          <i className="ti ti-key"></i>
                          <i className={`ti  show-pass ${showPassConfirm ? "ti-eye" : "ti-eye-off"}`} onClick={() => setShowPassConfirm(!showPassConfirm)}></i>
                          <input type={showPassConfirm ? "text" : "password"} name="user-PasswordCon" id="userPasswordCon" placeholder="비밀번호를 다시 입력하세요" required />
                          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="none" className="cmn-shape">
                            <path d="M0 0  L100 0  L100 75 L92 100 L0 100 Z" vectorEffect="non-scaling-stroke" />
                          </svg>
                        </div>
                      </div>
                      <div className="btn-wrapper mt-40">
                        <button className="btn--secondary" aria-label="가입하기" title="가입하기">
                          {" "}
                          가입하기{" "}
                        </button>
                      </div>
                    </form>
                  </div>
                  <div className="mt-60 h-a text-start">
                    <p>
                      이미 계정이 있으신가요? <Link href="/sign-in">로그인</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- ==== / authentication section end ==== --> */}
    </main>
  );
};

export default SignUpPage;
