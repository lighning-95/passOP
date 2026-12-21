import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faCopy,
	faEye,
	faEyeSlash,
	faTrash,
	faPencil,
	faPlus,
	faLeftLong,
} from "@fortawesome/free-solid-svg-icons";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
	const [isOpen, setIsOpen] = useState(false);
	const [form, setForm] = useState({
		username: "",
		password: "",
		sitename: "",
		id: "",
	});

	const [showPassword, setShowPassword] = useState(true);
	const [allPasswords, setAllPasswords] = useState([]);

	const show_toast = (msg) => {
		toast(msg, {
			position: "top-right",
			autoClose: 3000,
			hideProgressBar: true,
			closeOnClick: true,
			pauseOnHover: true,
			draggable: true,
			progress: undefined,
			theme: "dark",
			transition: Bounce,
		});
	};

	const saveToLocalStorage = (updatedPasswords) => {
		localStorage.setItem("pass_op_passwords", JSON.stringify(updatedPasswords));
	};

	const loadFromLocalStorage = async () => {
		const old_items = localStorage.getItem("pass_op_passwords");
		if (!old_items) return;

		try {
			const old_items_array = JSON.parse(old_items);
			if (Array.isArray(old_items_array) && old_items_array.length > 0) {
				setAllPasswords(old_items_array);
			}
		} catch (error) {
			console.error("Failed to parse saved passwords:", error);
		}
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		let updatedPasswords;
		let wasUpdated;
		if (form.id) {
			// Update existing password
			updatedPasswords = allPasswords.map((item) =>
				item.id === form.id ? { ...form } : item,
			);
			wasUpdated = true;
		} else {
			// Add new password
			updatedPasswords = [...allPasswords, { ...form, id: uuidv4() }];
			wasUpdated = false;
		}

		setAllPasswords(updatedPasswords);
		saveToLocalStorage(updatedPasswords);

		setForm({
			username: "",
			password: "",
			sitename: "",
			id: "",
		});

		setIsOpen(false);

		show_toast(wasUpdated ? "Password was updated" : "Password was added");
	};

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleUpdate = (user) => {
		const current_crendential = allPasswords.find((i) => {
			return i.id === user.id;
		});
		if (!current_crendential) return;

		setForm(current_crendential);
		setIsOpen(true);
	};

	const handleDelete = (user) => {
		// Asking for confirmation
		const confirmed = window.confirm("Are you sure want to delete it?");

		if (!confirmed) return;
		const new_arr = allPasswords.filter((i) => {
			return i.id != user.id;
		});
		setAllPasswords(new_arr);
		saveToLocalStorage(new_arr);

		show_toast("Password was deleted");
	};

	const toogleShowPassword = () => {
		setShowPassword(!showPassword);
	};

	const copyToClipBoard = (i) => {
		navigator.clipboard.writeText(i);
	};

	useEffect(() => {
		function load() {
			loadFromLocalStorage();
		}
		load();
	}, []);

	return (
		<>
			<ToastContainer
				position="top-right"
				autoClose={5000}
				hideProgressBar={false}
				newestOnTop={false}
				loseOnClick={false}
				rtl={false}
				draggable
				pauseOnHover
				theme="dark"
				transition={Bounce}
			/>
			<Navbar />
			<main className="text-white">
				<div>
					<div className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-2">
						{/* form Toggle Button */}
						<div className=" flex justify-center mb-4">
							<button
								type="button"
								onClick={() => {
									setIsOpen(!isOpen);

									setForm({
										username: "",
										password: "",
										id: "",
										sitename: "",
									});
								}}
								className="bg-emerald-500 hover:bg-emerald-400 text-xs text-black font-bold px-3 py-1.5 rounded-xl transition"
							>
								{isOpen ? (
									<>
										<FontAwesomeIcon icon={faLeftLong} />
										Return
									</>
								) : (
									<>
										<FontAwesomeIcon icon={faPlus} />
										Add new
									</>
								)}
							</button>
						</div>

						{/* Form */}
						<div className={`${isOpen ? "block" : "hidden"}`}>
							<form
								onSubmit={(e) => {
									handleSubmit(e);
									setIsOpen(false);
								}}
								className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-8 shadow-xl space-y-5"
							>
								<h2 className="text-xl sm:text-xl font-bold text-white text-center">
									Save a New <span className="text-emerald-400">Password</span>
								</h2>

								{/* Site Name */}
								<div className="flex flex-col gap-2">
									<label className="text-sm font-medium text-zinc-300">
										Website URL
									</label>
									<input
										type="text"
										name="sitename"
										value={form.sitename}
										onChange={(e) => handleChange(e)}
										placeholder="https://example.com"
										required
										className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-zinc-500 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
									/>
								</div>

								<div className="flex gap-2.5">
									{/* Username */}
									<div className="flex flex-col gap-2">
										<label className="text-sm font-medium text-zinc-300">
											Username / Email
										</label>
										<input
											type="text"
											name="username"
											value={form.username}
											onChange={(e) => handleChange(e)}
											placeholder="Enter your username"
											required
											className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-zinc-500 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
										/>
									</div>

									{/* Password */}
									<div className="flex flex-col gap-2 relative">
										<label className="text-sm font-medium text-zinc-300">
											Password
										</label>
										<div className="relative">
											<input
												type={showPassword ? "password" : "text"}
												name="password"
												value={form.password}
												onChange={(e) => handleChange(e)}
												placeholder="Enter your password"
												required
												className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-10 py-3 text-sm sm:text-base text-white placeholder-zinc-500 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
											/>
											<button
												type="button"
												onClick={toogleShowPassword}

												className="w-fit absolute top-3 right-3 text-zinc-300"
											>
												{showPassword ? (
													<FontAwesomeIcon icon={faEye} />
												) : (
													<FontAwesomeIcon icon={faEyeSlash} />
												)}
											</button>
										</div>
									</div>
								</div>

								{/* Submit */}
								<button
									type="submit"

									className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 rounded-xl transition duration-300 active:scale-[0.98]"
								>
									Save
								</button>
							</form>
						</div>
					</div>
				</div>

				{!allPasswords.length ? (
					<span
						className={`text-base lg:ml-44 md:ml-40 sm:ml-32 ml-11  text-shadow-white
        ${isOpen ? "hidden" : "block"}`}
					>
						No passwords to show
					</span>
				) : (
					<div
						className={`z-10 flex flex-col gap-4 container items-center h-[73vh] overflow-y-scroll sm:pb-24 pb-2
            ${isOpen ? "hidden" : "block"}`}
					>
						{allPasswords.map((user) => (
							<div
								key={user.id}
								className="password_card rounded-3xl sm:w-[70%] w-[90%]  border border-white/10
					 		  bg-black/10 p-5 shadow-xl backdrop-blur-3xl sm:mx-0 mx-3"
							>
								{/* First row: Site name */}
								<div className="mb-4">
									<p className="text-xs text-gray-400 mb-1">SITE NAME</p>
									<div className="flex justify-between items-start">
										<h3 className="sm:text-lg text-xs font-semibold 
										sm:w-[85%] w-[45%] wrap-break-word">
											{user.sitename}
										</h3>
										<button onClick={() => copyToClipBoard(user.sitename)}>
											<FontAwesomeIcon
												icon={faCopy}
												className="text-xl text-emerald-500 hover:text-emerald-600 cursor-pointer transition-colors"
											/>
										</button>
										<div className="flex gap-2">
											<button
												onClick={() => {
													handleUpdate(user);
												}}
												className="rounded-xl border border-white/20
												bg-white/15 px-2 py-2 text-sm font-medium
												text-white backdrop-blur-3xl mt-3
												transition hover:bg-white/20 active:scale-95"
											>
												<FontAwesomeIcon icon={faPencil} />
											</button>
											<button
												onClick={() => {
													handleDelete(user);
												}}
												className="rounded-xl border border-white/20
												bg-white/15 px-2 py-2 text-sm font-medium
												text-white backdrop-blur-3xl mt-3
												transition hover:bg-white/20 active:scale-95"
											>
												<FontAwesomeIcon icon={faTrash} />
											</button>
										</div>
									</div>
								</div>

								<div className="border-t border-white/20 mb-4" />

								{/* Second row: Username + Password */}
								<div className="grid grid-cols-2 gap-4">
									<div className="min-w-0">
										<div className="flex items-start justify-between">
											<div className="w-[40%]">
												<p className="text-xs text-gray-400 mb-2">USERNAME</p>
												<p className="font-medium text-xs sm:text-lg
												w-full sm:w-[200%]
												wrap-break-word">
													{user.username}
												</p>
											</div>
											<button
												className="mt-4"
												onClick={() => copyToClipBoard(user.username)}
											>
												<FontAwesomeIcon
													icon={faCopy}
													className="text-xl text-emerald-500 hover:text-emerald-600  cursor-pointer transition-colors"
												/>
											</button>
										</div>
									</div>

									<div className="min-w-0">
										<div className="flex items-center justify-between">
											<div>
												<p className="text-xs text-gray-400 mb-1">PASSWORD</p>
												<p className="font-medium sm:text-lg text-xs break-all">••••••••</p>
											</div>
											<button
												className="mt-4"
												onClick={() => copyToClipBoard(user.password)}>
												<FontAwesomeIcon
													icon={faCopy}
													className="text-xl text-emerald-500 hover:text-emerald-600  cursor-pointer transition-colors"
												/>
											</button>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</main>
			<div className="hidden sm:block">
				<Footer />
			</div>
		</>
	);
}

export default App;
