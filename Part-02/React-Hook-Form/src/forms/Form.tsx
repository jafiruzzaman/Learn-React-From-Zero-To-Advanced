import { useForm, type SubmitHandler } from "react-hook-form";

interface FormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();
  // onSubmit
  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log("START", data);

    await new Promise<void>((resolve) => {
      setTimeout(() => {
        console.log("END", data);
        resolve();
      }, 5000);
    });
  };

  return (
    <div className="space-y-4 bg-white p-8 rounded-xl">
      <h1 className="text-5xl text-gray-700 font-extrabold">React Hook Form</h1>
      <div className="flex items-start w-full ">
        <form
          className="w-full space-y-4"
          onSubmit={handleSubmit(onSubmit, (errors) =>
            console.log("FAILED VALIDATION:", errors),
          )}
        >
          <div className="flex flex-col">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter Your Name"
              {...register("name", {
                required: "Name is Required",
                minLength: {
                  value: 3,
                  message: "Name must be at least ",
                },
              })}
              className="min-w-fit border-blue-300 border-2 px-2 py-3 rounded-lg outline-none auto-complete"
            />
            {errors.name && (
              <p className="text-red-500">{errors.name?.message}</p>
            )}
          </div>
          <div className="flex flex-col">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Your Email"
              {...register("email", {
                required: "Email is required",
              })}
              className="min-w-fit border-blue-300 border-2 px-2 py-3 rounded-lg outline-none auto-complete"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email?.message}</p>
            )}
          </div>
          {/* Password */}
          <div className="flex flex-col">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Your Password"
              {...register("password", {
                required: "Password is Required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 Characters",
                },
              })}
              className="min-w-fit border-blue-300 border-2 px-2 py-3 rounded-lg outline-none auto-complete"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>
          <div className="flex flex-col">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Enter Your Confirm Password"
              {...register("confirmPassword", {
                required: "Confirm Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 Characters",
                },
              })}
              className="min-w-fit border-blue-300 border-2 px-2 py-3 rounded-lg outline-none auto-complete"
            />
            {errors.confirmPassword && (
              <p className="text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>
          {/* submit button */}
          <div className="flex items-center justify-center mt-4">
            <button
              className={
                isSubmitting
                  ? "bg-gray-600 text-white font-semibold px-8 py-3 w-full rounded-xl cursor-not-allowed"
                  : "bg-teal-500 text-white font-semibold px-8 py-3 w-full rounded-xl cursor-pointer"
              }
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "submitting..." : "submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
