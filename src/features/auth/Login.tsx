import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import type { AppDispatch } from "../../store";
import { login } from "../../store/user-store";
import type { AuthResponse } from "../../types";

type Form = { username: string; password: string };

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Form>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const onSubmit = async (data: Form) => {
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: data.username,
          password: data.password,
          expiresInMins: 30,
        }),
      });

      const dataRes = await res.json();

      const userLogin: AuthResponse = {
        id: dataRes.id,
        username: dataRes.username,
        firstName: dataRes.firstName,
        lastName: dataRes.firstName,
        image: dataRes.image,
        email: dataRes.email,
        role: dataRes.username === "emilys" ? "officer" : "user",
      };

      dispatch(
        login({
          token: dataRes.accessToken,
          currentAuth: userLogin,
          role: userLogin.role,
        }),
      );

      if (userLogin.role === "officer") navigate("/clients");
      else navigate("/profile");
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="h-screen w-full bg-slate-100">
      <div className="mx-auto flex max-w-md flex-col justify-center gap-4">
        <span className="w-full py-6 text-center text-2xl font-bold">
          Simple KYC Authentication
        </span>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 rounded-md bg-white p-6 shadow duration-300 hover:shadow-xl"
        >
          <span className="pb-4 text-xl font-bold">Sign in to platform</span>
          <Validator
            label="Your email"
            elementId="email"
            isRequired
            error={errors.username?.message}
          >
            <InputText
              id="email"
              placeholder="name@flowbite.com"
              defaultValue={"emilys"}
              {...register("username", { required: "Username required" })}
            />
          </Validator>
          <Validator
            label="Password"
            elementId="password"
            error={errors.password?.message}
            isRequired
          >
            <InputText
              type="password"
              id="password"
              defaultValue={"emilyspass"}
              {...register("password", { required: "Password required" })}
            />
          </Validator>
          <div className="grid grid-cols-2">
            <label htmlFor="remember" className="mb-5 flex items-center">
              <input
                id="remember"
                type="checkbox"
                value=""
                className="border-default-medium bg-neutral-secondary-medium focus:ring-brand-soft h-4 w-4 rounded-xs border focus:ring-2"
              />
              <p className="text-heading ms-2 text-sm font-medium select-none">
                Remember me
              </p>
            </label>
            <a
              href="/forgot-password"
              className="text-right text-sm text-blue-400"
            >
              Lost Password?
            </a>
          </div>

          <button
            type="submit"
            className="rounded-md bg-blue-600 px-5 py-2 text-center text-white"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
