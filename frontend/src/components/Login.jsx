import "./Login.css";
import { useState } from "react";

function Login() {
	const [dataForm, setDataForm] = useState({
		email: "",
		password: "",
	});

	const [errors, setErrors] = useState({});

	function handleOnChange(target) {
		const { name, value } = target;

		setDataForm((prevDataForm) => ({
			...prevDataForm,
			[name]: value,
		}));

		setErrors((prevErrors) => {
			const newErrors = { ...prevErrors };
			delete newErrors[name];

			return newErrors;
		});
	}

	function validate() {
		const newErrors = {};

		if (!dataForm.email.trim()) {
			newErrors.email = "Введите email";
		}

		if (!dataForm.password.trim()) {
			newErrors.password = "Введите пароль";
		}

		return newErrors;
	}

	const handleSubmit = (event) => {
		event.preventDefault();
		const errors = validate();
		setErrors(errors);

		if (Object.keys(errors).length > 0) return;

		return;
	};

	return (
		<div className="form__container">
			<div className="form">
				<h1 className="title">Login</h1>
				<form onSubmit={handleSubmit}>
					<div>
						<label htmlFor="email">Email</label>
						<input
							type="email"
							id="email"
							name="email"
							value={dataForm.email}
							onChange={({ target }) => handleOnChange(target)}
							className={errors.email ? "input_error" : ""}
						/>
						{errors.email && <p>{errors.email}</p>}
					</div>

					<div>
						<label htmlFor="password">Пароль</label>
						<input
							type="password"
							id="password"
							name="password"
							value={dataForm.password}
							onChange={({ target }) => handleOnChange(target)}
							className={errors.password ? "input_error" : ""}
						/>
						{errors.password && <p>{errors.password}</p>}
					</div>

					<button type="submit">Войти</button>
				</form>
			</div>
		</div>
	);
}

export default Login;
