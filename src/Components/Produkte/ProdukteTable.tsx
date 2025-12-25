// import { useEffect, useMemo, useState } from "react";
// import { useQuery, useQueryClient } from "@tanstack/react-query";
// import { api } from "../../lib/axios";
// import StatusToggle from "./StatusToggle";
// import ChannelBadge from "./ChannelBadge";
// import EditProductModal from "./EditProductModal";
// import { Ellipsis } from "lucide-react";


// type ApiProduct = {
//   id: number;
//   name: string;
//   brand: string;
//   sub_category: string;
//   price: string;
//   stock_quantity: number;
//   is_active: boolean;
//   online: boolean;
//   local: boolean;
// };

// export type Product = {
//   id: number;
//   name: string;
//   brand: string;
//   category: string;
//   price: number;
//   stock: number;
//   shop: ("online" | "local")[];
//   isActive: boolean;
// };

// const ITEMS_PER_PAGE = 5;


// function useDebounce<T>(value: T, delay = 400) {
//   const [debouncedValue, setDebouncedValue] = useState(value);

//   useEffect(() => {
//     const timer = setTimeout(() => setDebouncedValue(value), delay);
//     return () => clearTimeout(timer);
//   }, [value, delay]);

//   return debouncedValue;
// }


// const mapApiProductToProduct = (p: ApiProduct): Product => ({
//   id: p.id,
//   name: p.name,
//   brand: p.brand,
//   category: p.sub_category,
//   price: Number(p.price),
//   stock: p.stock_quantity,
//   shop: [
//     ...(p.online ? (["online"] as const) : []),
//     ...(p.local ? (["local"] as const) : []),
//   ] as ("online" | "local")[],
//   isActive: p.is_active,
// });


// const ProdukteTable = () => {
//   const queryClient = useQueryClient();

//   const [editingProduct, setEditingProduct] = useState<Product | null>(null);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);


//   const normalizedSearch = search.trim().toLowerCase();
//   const debouncedSearch = useDebounce(normalizedSearch);
//   const isSearchActive = debouncedSearch.length >= 2;

//   useEffect(() => {
//     setPage(1);
//   }, [debouncedSearch]);


//   const queryKey = useMemo(
//     () =>
//       isSearchActive
//         ? ["products", "search", debouncedSearch, page]
//         : ["products", "list", page],
//     [isSearchActive, debouncedSearch, page]
//   );

//   const { data } = useQuery({
//     queryKey,
//     queryFn: async () => {
//       const res = await api.get("/api/products/partner/", {
//         params: {
//           page,
//           limit: ITEMS_PER_PAGE,
//           ...(isSearchActive && { search: debouncedSearch }),
//         },
//       });
//       return res.data;
//     },
//   });

//   const products: Product[] =
//     (data?.results?.map(mapApiProductToProduct) ?? []) as Product[];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-full bg-white px-6 md:px-8 py-8 md:py-10 rounded-xl shadow">
//         {/* HEADER */}
//         <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
//           <div>
//             <h1 className="text-2xl font-semibold text-gray-900">
//               Produktübersicht
//             </h1>
//             <p className="text-sm text-gray-500">
//               {(data as any)?.count ?? 0} Produkte insgesamt
//             </p>
//           </div>

//           <input
//             type="text"
//             placeholder="Produkte suchen…"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg text-sm"
//           />
//         </div>

//         <div className="md:hidden space-y-4">
//           {products.length === 0 ? (
//             <div className="text-center text-sm text-gray-500 py-10">
//               No data found
//             </div>
//           ) : (
//             products.map((p) => (
//               <div
//                 key={p.id}
//                 className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm"
//               >
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <h3 className="font-semibold text-gray-900">{p.name}</h3>
//                     <p className="text-sm text-gray-500">{p.brand}</p>
//                     <p className="text-sm text-gray-500">{p.category}</p>
//                   </div>

//                   <button
//                     onClick={() => setEditingProduct(p)}
//                     className="text-green-600 hover:bg-gray-100 p-1 rounded"
//                   >
//                     <Ellipsis size={18} />
//                   </button>
//                 </div>

//                 <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
//                   <div>
//                     <p className="text-gray-400">Preis</p>
//                     <p className="font-medium">€{p.price}</p>
//                   </div>

//                   <div>
//                     <p className="text-gray-400">Lager</p>
//                     <p className="font-medium">{p.stock}</p>
//                   </div>

//                   <div>
//                     <p className="text-gray-400">Kanäle</p>
//                     <div className="flex gap-2 mt-1">
//                       {p.shop.map((c) => (
//                         <ChannelBadge key={c} type={c} />
//                       ))}
//                     </div>
//                   </div>

//                   <div>
//                     <p className="text-gray-400">Status</p>
//                     <StatusToggle
//                       productId={p.id}
//                       checked={p.isActive}
//                       onSuccess={() =>
//                         queryClient.invalidateQueries({
//                           queryKey: ["products"],
//                         })
//                       }
//                     />
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {/* ---------------- DESKTOP ---------------- */}
//         <div className="hidden md:block border border-gray-100 rounded-xl overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50 text-sm border-b border-gray-100">
//               <tr>
//                 <th className="px-6 py-4 text-left">Produkt</th>
//                 <th className="px-6 py-4 text-left">Marke</th>
//                 <th className="px-6 py-4 text-left">Kategorie</th>
//                 <th className="px-6 py-4 text-left">Preis</th>
//                 <th className="px-6 py-4 text-left">Lager</th>
//                 <th className="px-6 py-4 text-left">Kanäle</th>
//                 <th className="px-6 py-4 text-left">Status</th>
//                 <th className="px-6 py-4 text-left">Aktion</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-gray-100">
//               {products.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="px-6 py-10 text-center text-sm text-gray-500"
//                   >
//                     No data found
//                   </td>
//                 </tr>
//               ) : (
//                 products.map((p) => (
//                   <tr key={p.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 font-medium">{p.name}</td>
//                     <td className="px-6 py-4">{p.brand}</td>
//                     <td className="px-6 py-4">{p.category}</td>
//                     <td className="px-6 py-4">€{p.price}</td>
//                     <td className="px-6 py-4">{p.stock}</td>
//                     <td className="px-6 py-4 flex gap-2">
//                       {p.shop.map((c) => (
//                         <ChannelBadge key={c} type={c} />
//                       ))}
//                     </td>
//                     <td className="px-6 py-4">
//                       <StatusToggle
//                         productId={p.id}
//                         checked={p.isActive}
//                         onSuccess={() =>
//                           queryClient.invalidateQueries({
//                             queryKey: ["products"],
//                           })
//                         }
//                       />
//                     </td>
//                     <td className="px-6 py-4">
//                       <button
//                         onClick={() => setEditingProduct(p)}
//                         className="text-green-600 hover:bg-gray-100 p-1 rounded"
//                       >
//                         <Ellipsis size={18} />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* ---------------- PAGINATION (FIXED) ---------------- */}
//         <div className="flex justify-between items-center mt-6">
//           <button
//             onClick={() => setPage((p) => Math.max(p - 1, 1))}
//             disabled={!(data as any)?.previous}
//             className="px-4 py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-100 disabled:opacity-40"
//           >
//             ← Previous
//           </button>

//           <span className="text-sm text-gray-600">
//             Page {page}
//           </span>

//           <button
//             onClick={() => setPage((p) => p + 1)}
//             disabled={!(data as any)?.next}
//             className="px-4 py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-100 disabled:opacity-40"
//           >
//             Next →
//           </button>
//         </div>
//       </div>

//       {editingProduct && (
//         <EditProductModal
//           product={editingProduct}
//           onClose={() => setEditingProduct(null)}
//           onSave={() => setEditingProduct(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default ProdukteTable;




















import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { api } from "../../lib/axios";
import StatusToggle from "./StatusToggle";
import ChannelBadge from "./ChannelBadge";
import { Trash2, Pencil } from "lucide-react";
import Swal from "sweetalert2";

/* ===================== TYPES ===================== */

type ApiColor = {
  id: number;
  hex_code: string;
};

type SizeQuantity = {
  size_id: number;
  quantity: number;
  size?: string[];
};

type ApiProduct = {
  id: number;
  name: string;
  brand: string;
  sub_category: string;
  price: string;
  stock_quantity: number;
  is_active: boolean;
  online: boolean;
  local: boolean;
  size?: SizeQuantity[];
  color?: ApiColor[];
};

export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  shop: ("online" | "local")[];
  isActive: boolean;
  size?: SizeQuantity[];
  color: ApiColor[];
};

type UpdateProductPayload = {
  price: string;
  stock_quantity: number;
  is_active: boolean;
  online: boolean;
  local: boolean;
  color: ApiColor[];
  sizes: SizeQuantity[];
  colors?: number[]; // For API request
};

const ITEMS_PER_PAGE = 5;

/* ===================== UTILS ===================== */

function useDebounce<T>(value: T, delay: number = 400): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

const mapApiProductToProduct = (p: ApiProduct): Product => ({
  id: p.id,
  name: p.name,
  brand: p.brand,
  category: p.sub_category,
  price: Number(p.price),
  stock: p.stock_quantity,
  shop: [...(p.online ? ["online"] : []), ...(p.local ? ["local"] : [])],
  isActive: p.is_active,
  size: p.size ?? [],
  color: p.color ?? [],
});

/* ===================== COMPONENT ===================== */

const ProdukteTable = (): JSX.Element => {
  const queryClient = useQueryClient();

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isUpdateOpen, setIsUpdateOpen] = useState<boolean>(false);

  const [updateForm, setUpdateForm] = useState<UpdateProductPayload>({
    price: "",
    stock_quantity: 0,
    is_active: true,
    online: false,
    local: false,
    color: [],
    sizes: [],
  });

  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  const debouncedSearch = useDebounce(search.trim().toLowerCase());
  const isSearchActive = debouncedSearch.length >= 2;

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  /* ===================== QUERY ===================== */

  const queryKey = useMemo(
    () =>
      isSearchActive
        ? ["products", "search", debouncedSearch, page]
        : ["products", "list", page],
    [isSearchActive, debouncedSearch, page]
  );

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await api.get("/api/products/partner/", {
        params: {
          page,
          limit: ITEMS_PER_PAGE,
          ...(isSearchActive && { search: debouncedSearch }),
        },
      });
      return res.data;
    },
  });

  const products: Product[] =
    data?.results?.map(mapApiProductToProduct) ?? [];

  /* ===================== MUTATIONS ===================== */

  const deleteMutation = useMutation({
    mutationFn: (productId: number) =>
      api.patch(`/api/products/partner/${productId}/del/`),
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      productId,
      payload,
    }: {
      productId: number;
      payload: UpdateProductPayload;
    }) => {
      // Prepare the data for API
      const apiPayload: any = {
        price: parseFloat(payload.price) || 0,
        stock_quantity: payload.stock_quantity,
        is_active: payload.is_active,
        online: payload.online,
        local: payload.local,
      };

      // Add colors if present
      if (payload.color && payload.color.length > 0) {
        apiPayload.colors = payload.color.map(c => c.id).filter(id => id > 0);
      }

      // Add sizes if present
      if (payload.sizes && payload.sizes.length > 0) {
        apiPayload.sizes = payload.sizes
          .filter(s => s.size_id > 0 && s.quantity > 0)
          .map(s => ({
            size_id: s.size_id,
            quantity: s.quantity
          }));
      }

      const response = await api.patch(
        `/api/products/partner/${productId}/update/`,
        apiPayload
      );
      return response.data;
    },
  });

  /* ===================== HANDLERS ===================== */

  const handleDelete = (productId: number): void => {
    Swal.fire({
      title: "Are you sure?",
      text: "This product will be deleted",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#dc2626",
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(productId, {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            Swal.fire({
              title: "Deleted!",
              text: "Product deleted successfully",
              icon: "success",
              timer: 2000,
              showConfirmButton: false
            });
          },
          onError: () => {
            Swal.fire({
              title: "Error!",
              text: "Failed to delete product",
              icon: "error",
              timer: 2000,
              showConfirmButton: false
            });
          },
        });
      }
    });
  };

  const openUpdateModal = (product: Product): void => {
    setEditingProduct(product);
    setUpdateForm({
      price: String(product.price),
      stock_quantity: product.stock,
      is_active: product.isActive,
      online: product.shop.includes("online"),
      local: product.shop.includes("local"),
      color: product.color,
      sizes: product.size?.map(s => ({ 
        size_id: s.size_id, 
        quantity: s.quantity 
      })) || [],
    });
    setIsUpdateOpen(true);
  };

  const handleColorChange = (index: number, value: string): void => {
    const updated = [...updateForm.color];
    if (updated[index]) {
      updated[index].hex_code = value;
      setUpdateForm({ ...updateForm, color: updated });
    }
  };

  const addColor = (): void => {
    const newId = updateForm.color.length > 0 
      ? Math.max(...updateForm.color.map(c => c.id)) + 1 
      : Date.now();
    
    setUpdateForm({
      ...updateForm,
      color: [...updateForm.color, { id: newId, hex_code: "#000000" }],
    });
  };

  const removeColor = (index: number): void => {
    setUpdateForm({
      ...updateForm,
      color: updateForm.color.filter((_, i) => i !== index),
    });
  };

  const addSizeRow = (): void => {
    setUpdateForm({
      ...updateForm,
      sizes: [...updateForm.sizes, { size_id: 0, quantity: 0 }],
    });
  };

  const removeSizeRow = (index: number): void => {
    const updated = updateForm.sizes.filter((_, i) => i !== index);
    setUpdateForm({ ...updateForm, sizes: updated });
  };

  const updateSizeRow = (
    index: number,
    field: keyof SizeQuantity,
    value: number
  ): void => {
    const updated = [...updateForm.sizes];
    updated[index][field] = value;
    setUpdateForm({ ...updateForm, sizes: updated });
  };

  const handleUpdateSubmit = (): void => {
    if (!editingProduct) return;

    // Validate required fields
    if (!updateForm.price || parseFloat(updateForm.price) <= 0) {
      Swal.fire({
        title: "Validation Error",
        text: "Please enter a valid price",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false
      });
      return;
    }

    if (updateForm.stock_quantity < 0) {
      Swal.fire({
        title: "Validation Error",
        text: "Stock quantity cannot be negative",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false
      });
      return;
    }

    updateMutation.mutate(
      {
        productId: editingProduct.id,
        payload: updateForm,
      },
      {
        onSuccess: (response) => {
          console.log("Update successful:", response);
          queryClient.invalidateQueries({ queryKey: ["products"] });
          setIsUpdateOpen(false);
          
          Swal.fire({
            title: "Success!",
            text: "Product updated successfully",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
          });
        },
        onError: (error: any) => {
          console.error("Update error:", error);
          
          let errorMessage = "Failed to update product";
          if (error.response?.data?.message) {
            errorMessage = error.response.data.message;
          } else if (error.message) {
            errorMessage = error.message;
          }
          
          Swal.fire({
            title: "Error!",
            text: errorMessage,
            icon: "error",
            timer: 3000,
            showConfirmButton: true
          });
        },
      }
    );
  };

  /* ===================== UI ===================== */

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-6 py-8 rounded-xl shadow">
        <div className="flex justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Produktübersicht</h1>
            <p className="text-sm text-gray-500">
              {data?.count ?? 0} Produkte insgesamt
            </p>
          </div>

          <input
            type="text"
            placeholder="Produkte suchen…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <table className="w-full border rounded-xl">
          <thead className="bg-gray-50 text-sm">
            <tr>
              <th className="px-6 py-4 text-left">Produkt</th>
              <th className="px-6 py-4 text-left">Marke</th>
              <th className="px-6 py-4 text-left">Kategorie</th>
              <th className="px-6 py-4 text-left">Preis</th>
              <th className="px-6 py-4 text-left">Lager</th>
              <th className="px-6 py-4 text-left">Kanäle</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Aktion</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{p.name}</td>
                <td className="px-6 py-4">{p.brand}</td>
                <td className="px-6 py-4">{p.category}</td>
                <td className="px-6 py-4">€{p.price.toFixed(2)}</td>
                <td className="px-6 py-4">{p.stock}</td>
                <td className="px-6 py-4 flex gap-2">
                  {p.shop.map((c) => (
                    <ChannelBadge key={c} type={c} />
                  ))}
                </td>
                <td className="px-6 py-4">
                  <StatusToggle
                    productId={p.id}
                    checked={p.isActive}
                    onSuccess={() =>
                      queryClient.invalidateQueries({ queryKey: ["products"] })
                    }
                  />
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <button 
                    onClick={() => openUpdateModal(p)}
                    className="text-blue-600 hover:text-blue-800 transition-colors p-1 hover:bg-blue-50 rounded"
                    title="Edit product"
                  >
                    <Pencil size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="text-red-600 hover:text-red-800 transition-colors p-1 hover:bg-red-50 rounded"
                    title="Delete product"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* UPDATE MODAL */}
      {isUpdateOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-lg flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-6 border-b sticky top-0 bg-white z-10">
              <h2 className="text-xl font-semibold text-gray-800">#abbon</h2>
              {editingProduct && (
                <p className="text-gray-600 mt-1">{editingProduct.name}</p>
              )}
            </div>

            {/* Modal Content - Scrollable */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              {/* Price Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preis (€) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={updateForm.price}
                  onChange={(e) =>
                    setUpdateForm({ ...updateForm, price: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>

              {/* Stock Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  min="0"
                  value={updateForm.stock_quantity}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      stock_quantity: Number(e.target.value),
                    })
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0"
                />
              </div>

              {/* Sizes Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sizes & Quantities
                </label>
                <div className="space-y-3">
                  {updateForm.sizes.map((size, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex-1">
                        <label className="block text-xs text-gray-500 mb-1">Size ID</label>
                        <input
                          type="number"
                          min="0"
                          value={size.size_id || ""}
                          onChange={(e) =>
                            updateSizeRow(index, "size_id", Number(e.target.value))
                          }
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Size ID"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-gray-500 mb-1">Quantity</label>
                        <input
                          type="number"
                          min="0"
                          value={size.quantity || ""}
                          onChange={(e) =>
                            updateSizeRow(index, "quantity", Number(e.target.value))
                          }
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Quantity"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSizeRow(index)}
                        className="text-red-500 hover:text-red-700 p-2 mt-5 transition-colors"
                        title="Remove size"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addSizeRow}
                  className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                >
                  + Add Size
                </button>
              </div>

              {/* Colors Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Colors
                </label>
                <div className="space-y-3">
                  {updateForm.color.map((color, index) => (
                    <div key={color.id || index} className="flex items-center gap-3">
                      <input
                        type="color"
                        value={color.hex_code}
                        onChange={(e) => handleColorChange(index, e.target.value)}
                        className="h-10 w-10 cursor-pointer rounded border border-gray-300"
                        title="Select color"
                      />
                      <div className="flex-1">
                        <input
                          value={color.hex_code}
                          onChange={(e) => handleColorChange(index, e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="#000000"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeColor(index)}
                        className="text-red-500 hover:text-red-700 p-2 transition-colors"
                        title="Remove color"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addColor}
                  className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                >
                  + Add Color
                </button>
              </div>

              {/* Channels Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kanāle
                </label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={updateForm.online}
                      onChange={(e) =>
                        setUpdateForm({ ...updateForm, online: e.target.checked })
                      }
                      className="h-5 w-5 rounded border-gray-300 text-blue-600 cursor-pointer focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Online</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={updateForm.local}
                      onChange={(e) =>
                        setUpdateForm({ ...updateForm, local: e.target.checked })
                      }
                      className="h-5 w-5 rounded border-gray-300 text-blue-600 cursor-pointer focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Lokal</span>
                  </label>
                </div>
              </div>

              {/* Active Status */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={updateForm.is_active}
                    onChange={(e) =>
                      setUpdateForm({ ...updateForm, is_active: e.target.checked })
                    }
                    className="h-5 w-5 rounded border-gray-300 text-blue-600 cursor-pointer focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Active</span>
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t sticky bottom-0 bg-white">
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setIsUpdateOpen(false)}
                  className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  disabled={updateMutation.isPending}
                >
                  Abbrechen
                </button>
                <button
                  type="button"
                  onClick={handleUpdateSubmit}
                  disabled={updateMutation.isPending}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {updateMutation.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Updating...
                    </>
                  ) : (
                    "Speichern"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProdukteTable;

