//file-test lamf popup
// import { Form } from 'antd';
// const createProduct = () => {
//     const [form] = Form.useForm()

//   const dataForm =
//     formSection?.type === "ProductSubmitForm"
//       ? formSection.customAttributes.form
//       : [];
//   return (
//     <Form
//       form={form}
//       layout="vertical"
//       className="min-w-60 md:min-w-90"
//       onFinish={handleSubmit}
//     >
//       {dataForm.map((field) => (
//         <Form.Item
//           key={field.name}
//           name={field.name}
//           label={<div className="font-medium">{field.label}</div>}
//           rules={buildRules(field)}
//         >
//           {renderField(field, handleUpload)}
//         </Form.Item>
//       ))}
//       <button
//         style={{
//           backgroundColor: "#e5b2d2",
//           opacity: fakeLoading ? 0.7 : 1,
//           cursor: fakeLoading ? "not-allowed" : "pointer",
//           border: "none",
//         }}
//         className="flex flex-row gap-2 items-center px-2 py-1.5 rounded-lg justify-center text-white text-xs w-full hover:ring-[#e5b2d266] hover:shadow-[0_0_4px_#e5b2d2]"
//         type="submit"
//       >
//         <div className="font-semibold text-sm">
//           {fakeLoading ? (
//             <div className="flex flex-row items-center gap-3">
//               <Spin
//                 indicator={
//                   <LoadingOutlined
//                     spin
//                     style={{ fontSize: 14, color: "white" }}
//                   />
//                 }
//               />
//               <span>Đang xử lý...</span>
//             </div>
//           ) : (
//             "Tạo sản phẩm"
//           )}
//         </div>
//       </button>
//     </Form>
//   );
// }

// export default createProduct
