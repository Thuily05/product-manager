import { ConfigProvider, Form, Grid, message, Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { useGetDataProductQuery } from "../../apis/store/services/productService";
import type { DataDetail } from "../../apis/types/product";
import { useEffect, useMemo, useState } from "react";
import { buildRules, renderField } from "./components/utils";
import { openModal } from "../../apis/store/slices/modalHelper";

const MainView = () => {
  const { useBreakpoint } = Grid;
  const screen = useBreakpoint();
  const { data, isLoading, isError } = useGetDataProductQuery();
  const [form] = Form.useForm();
  const [fakeLoading, setFakeLoading] = useState<boolean>(false);
  const [dataRender, setDataRender] = useState<DataDetail[]>([]);
  const [imgUrl, setImgUrl] = useState<string>("/sakura.webp");

  const listSection = data?.data.find((item) => item.type === "ProductList");
  const formSection = data?.data.find(
    (item) => item.type === "ProductSubmitForm",
  );

  const dataList = useMemo(() => {
    if (!listSection) return [];
    if (listSection.type === "ProductList") {
      return listSection.customAttributes?.productlist?.items || [];
    }
    return [];
  }, [listSection]);

  const dataForm =
    formSection?.type === "ProductSubmitForm"
      ? formSection.customAttributes.form
      : [];

  //giả lập tạo sản phẩm, sau khi reload trang, sản phẩm mới sẽ biến mất do đây chỉ là state tạm thời
  /* eslint-disable */
  const handleSubmit = (values: any) => {
    setFakeLoading(true);
    setTimeout(() => {
      const { productName, imageUrl, ...rest } = values;
      const valuesNew = {
        ...rest,
        name: values.productName,
        imageSrc: imgUrl,
      };
      setDataRender([valuesNew, ...dataRender]);
      setFakeLoading(false);
      message.success("Tạo sản phẩm thành công");
    }, 2000);
  };
  /* eslint-enable */

  const handleUpload = (file: File) => {
    console.log(file);
    const url = URL.createObjectURL(file);
    setImgUrl(url);
  };

  useEffect(() => {
    setDataRender(dataList);
  }, [dataList]);

  return (
    <div>
      {isLoading || isError ? (
        <div className="w-screen h-screen gap-5 flex items-center justify-center">
          <Spin />
        </div>
      ) : (
        <ConfigProvider
          theme={{
            components: {
              Form: {
                itemMarginBottom: 12,
              },
            },
          }}
        >
          <div className="w-screen overflow-auto p-5 flex flex-col gap-3 md:gap-5 items-center justify-center">
            <button
              onClick={() => {
                openModal({
                  content: <div>Hello ni</div>,
                  options: {
                    title: "Test 007",
                    width: screen.lg ? 800 : "90%",
                  },
                });
              }}
            >
              Click test
            </button>
            <div className="text-sm md:text-[20px] font-bold">
              Quản lý sản phẩm
            </div>
            <Form
              form={form}
              layout="vertical"
              className="min-w-60 md:min-w-90"
              onFinish={handleSubmit}
            >
              {dataForm.map((field) => (
                <Form.Item
                  key={field.name}
                  name={field.name}
                  label={<div className="font-medium">{field.label}</div>}
                  rules={buildRules(field)}
                >
                  {renderField(field, handleUpload)}
                </Form.Item>
              ))}
              <button
                style={{
                  backgroundColor: "#e5b2d2",
                  opacity: fakeLoading ? 0.7 : 1,
                  cursor: fakeLoading ? "not-allowed" : "pointer",
                  border: "none",
                }}
                className="flex flex-row gap-2 items-center px-2 py-1.5 rounded-lg justify-center text-white text-xs w-full hover:ring-[#e5b2d266] hover:shadow-[0_0_4px_#e5b2d2]"
                type="submit"
              >
                <div className="font-semibold text-sm">
                  {fakeLoading ? (
                    <div className="flex flex-row items-center gap-3">
                      <Spin
                        indicator={
                          <LoadingOutlined
                            spin
                            style={{ fontSize: 14, color: "white" }}
                          />
                        }
                      />
                      <span>Đang xử lý...</span>
                    </div>
                  ) : (
                    "Tạo sản phẩm"
                  )}
                </div>
              </button>
            </Form>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {dataList &&
                dataRender.map((item: DataDetail) => (
                  <div className="flex flex-col items-start gap-1 cursor-pointer">
                    <img
                      className="object-cover w-50 h-50 md:w-60 md:h-60 overflow-hidden "
                      src={item.imageSrc}
                    />
                    <div>
                      <div className="text-sm md:text-[16px] font-semibold">
                        {item.name}
                      </div>
                      <div className="text-xs md:text-sm">
                        {item.price.toLocaleString("vi-VN", {
                          style: "currency",
                          currency: "VND",
                        })}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </ConfigProvider>
      )}
    </div>
  );
};

export default MainView;
