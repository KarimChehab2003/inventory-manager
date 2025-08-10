import { FaPlus } from "react-icons/fa"
import GenericForm from "../components/GenericForm";
import { addProductFields } from "../features/products/constants";
import { useInventoryStore } from "../features/products/store";

function Header() {
    const { modalType, setModalType, toggleModal } = useInventoryStore();

    return (
        <header className="bg-white border-b border-b-gray-200 p-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center ">
                <h1 className="text-2xl font-bold capitalize">📦 inventory manager</h1>
                <button className="capitalize px-3.5 py-2 rounded-md space-x-2 bg-blue-600 text-white flex justify-center items-center font-semibold cursor-pointer hover:bg-blue-700 transition-colors duration-200" onClick={() => setModalType("add")}>
                    <FaPlus />
                    <span>add product</span>
                </button>
                {
                    modalType === "add" && (
                        <GenericForm title="add new product" fields={addProductFields} closeModal={toggleModal} type="add" />
                    )
                }
            </div>
        </header >
    );
}

export default Header;