import { useState } from "react";
import "./RequestForm.css";

export function RequestForm() {
	const [name, setName] = useState("");
	const [phone, setPhone] = useState("");
	const [problem, setProblem] = useState("");

	const [isLoading, setIsLoading] = useState(false);
	const [successMessage, setSuccessMessage] = useState("");

	const handleSubmit = async (event) => {
		event.preventDefault();

		setIsLoading(true);
		setSuccessMessage("");

		try {
			const response = await fetch("http://localhost:5000/api/requests", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					name,
					phone,
					problem,
				}),
			});

			if (!response.ok) {
				throw new Error("Ошибка при отправке заявки");
			}

			await response.json();

			setSuccessMessage("Ваша заявка успешно отправлена!");
			setName("");
			setPhone("");
			setProblem("");
		} catch (error) {
			console.error(error.message);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="form__container">
			<form className="form" onSubmit={handleSubmit}>
				<h1 className="title">Запись к врачу</h1>
				<input
					type="text"
					placeholder="ФИО"
					value={name}
					onChange={(event) => setName(event.target.value)}
					required
				/>

				<input
					type="tel"
					placeholder="Номер телефона"
					value={phone}
					onChange={(event) => setPhone(event.target.value)}
					required
				/>

				<textarea
					placeholder="Опишите вашу проблему"
					value={problem}
					onChange={(event) => setProblem(event.target.value)}
				/>

				<button type="submit" disabled={isLoading}>
					{isLoading ? "ОТПРАВКА..." : "ОТПРАВИТЬ"}
				</button>
			</form>
			{successMessage && (
				<p className="success__message">{successMessage}</p>
			)}
		</div>
	);
}
