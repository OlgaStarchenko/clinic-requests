import "./RequestForm.css";

export function RequestForm() {
	return (
		<div className="form__container">
			<form className="form">
				<input type="text" placeholder="ФИО" required />

				<input type="tel" placeholder="Номер телефона" required />

				<textarea placeholder="Опишите вашу проблему" />

				<button type="submit">ОТПРАВИТЬ</button>
			</form>
		</div>
	);
}
