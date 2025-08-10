import { useForm } from "react-hook-form"
import { FaXmark } from "react-icons/fa6"
import type { AdjustStockFormInput, Field, Product, ProductFormInput } from "../features/products/types"
import { useAddProduct, useUpdateProduct } from "../features/products/hooks"
import { Timestamp } from "firebase/firestore"
import LoadingSpinner from "./LoadingSpinner"
import { useInventoryStore } from "../features/products/store"

type GenericFormProps =
    | {
        title: string;
        type: "add" | "update";
        fields: Field[];
        closeModal: () => void;
        product?: Product;
    }
    | {
        title: string;
        type: "adjust";
        fields: Field[];
        closeModal: () => void;
        product: Product;
    };

function GenericForm({ title, type, fields, closeModal, product }: GenericFormProps) {
    const { register, handleSubmit, formState: { errors } } = useForm<ProductFormInput | AdjustStockFormInput>({
        defaultValues: type === "adjust" ?
            {
                reason: "Stock Purchase"
            } : type === "update" && product ? {
                ...product,
                createdAt: product.createdAt.toDate() || product.createdAt,
                updatedAt: product.updatedAt.toDate() || new Date()
            } : {
                lowStockThreshold: 10,
                createdAt: new Date(),
                updatedAt: new Date()
            }
    });
    const { mutate: addProductMutation, isPending: isAdding } = useAddProduct();
    const { mutate: updateProductMutation } = useUpdateProduct();
    const { toggleModal } = useInventoryStore();

    const onSubmit = (data: ProductFormInput | AdjustStockFormInput) => {
        switch (type) {
            case "add":
                {
                    const formattedData: Product = {
                        ...(data as ProductFormInput),
                        createdAt: Timestamp.fromDate(((data as ProductFormInput)).createdAt),
                        updatedAt: Timestamp.fromDate(((data as ProductFormInput)).updatedAt)
                    };

                    addProductMutation(formattedData, {
                        onSuccess: () => {
                            toggleModal();
                        }
                    })
                    return;
                }
            case "update":
                {
                    const formattedData: Product = {
                        ...(data as ProductFormInput),
                        createdAt: Timestamp.fromDate((data as ProductFormInput).createdAt),
                        updatedAt: Timestamp.fromDate((data as ProductFormInput).updatedAt)
                    };

                    updateProductMutation({ id: product!.id, updates: formattedData }, {
                        onSuccess: () => {
                            toggleModal()
                        }
                    })
                    return;
                }
            case "adjust": {
                const { adjustmentType, quantity } = data as AdjustStockFormInput
                console.log(data);
                const newQuantity = adjustmentType === "Increase Stock" ? (product.quantity + quantity) : (product.quantity - quantity);
                updateProductMutation({
                    id: product.id,
                    updates: {
                        ...product,
                        quantity: Math.max(0, newQuantity),
                        updatedAt: Timestamp.fromDate(new Date())
                    }
                }, {
                    onSuccess: () => {
                        toggleModal()
                    }
                })
            }
        }
    }

    return (
        <div className="fixed z-50 top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center px-4">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg animate-fade-in-down space-y-4 max-w-md w-full">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold capitalize">{title}</h2>
                    <FaXmark onClick={closeModal} className="text-lg text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer" />
                </div>

                {/* Adjust Stock headers */}
                {
                    type === "adjust" && (
                        <div>
                            <p className="capitalize text-gray-600 text-sm">
                                product: <span className="font-medium text-gray-700">{product?.name}</span>
                            </p>
                            <p className="capitalize text-gray-600 text-sm">
                                current stock: <span className="font-medium text-gray-700">{product?.quantity}</span>
                            </p>
                        </div>
                    )
                }

                {/* Modal fields */}
                <ul className="grid grid-cols-1 gap-y-4">
                    {
                        fields.map((field) => (
                            <li key={field.id} className="flex flex-col space-y-1">
                                <label htmlFor={field.id} className="text-sm font-medium text-gray-700 capitalize">{field.label}</label>
                                {
                                    field.type !== "select" ? (
                                        <input type={field.type} id={field.id} {...register(field.id as keyof Product, { required: "This field is required", valueAsNumber: field.type === "number" })}
                                            step={0.01} className="px-3.5 py-2 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200" />
                                    ) : (
                                        <select id={field.id} {...register(field.id as keyof Product, { required: "This field is required" })} className="border border-gray-300 bg-gray-200 px-3.5 py-2 rounded-lg hover:bg-gray-300 transition-colors duration-200 cursor-pointer">
                                            {
                                                field.options!.map((option) => (
                                                    <option key={option} value={option}>{option.charAt(0).toLocaleUpperCase() + option.slice(1)}</option>
                                                ))
                                            }
                                        </select>
                                    )
                                }

                                {
                                    errors && (
                                        <p className="text-red-700">{errors[field.id as keyof (ProductFormInput | AdjustStockFormInput)]?.message}</p>
                                    )
                                }
                            </li>
                        ))
                    }
                </ul>

                {/* Modal action buttons */}
                <div className="flex justify-end items-center space-x-2">
                    <button onClick={closeModal} className="rounded-md px-3.5 py-2 text-gray-700 bg-white hover:bg-gray-300 transition-colors duration-200 capitalize cursor-pointer" >cancel</button>
                    <button type="submit" disabled={isAdding} className={`rounded-md px-3.5 py-2 text-white ${type !== "adjust" ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"} transition-colors duration-300 capitalize cursor-pointer flex justify-center items-center space-x-2`}>
                        {isAdding && <LoadingSpinner />}
                        {type !== "adjust" ? "save product" : "update stock"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default GenericForm;