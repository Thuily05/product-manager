import { Button, Input, InputNumber, message, Upload } from "antd";
import { CloudUploadOutlined } from "@ant-design/icons";

const beforeUpload = (file: File) => {
  const isLt5M = file.size / 1024 / 1024 < 5; // kiểm tra dung lượng < 5MB
  if (!isLt5M) {
    message.error("File phải nhỏ hơn 5MB!");
    return Upload.LIST_IGNORE;
  } else return false;
};
/* eslint-disable */
export const buildRules = (field: any) => {
  const rules: any[] = [];

  if (field.required) {
    if (field.type === "text")
      rules.push({
        required: true,
        whitespace: true,
        message: `Vui lòng không để trống ${field.label.toLowerCase()}`,
      });
    if (field.type === "number")
      rules.push({
        required: true,
        message: `Vui lòng nhập số và không để trống ${field.label.toLowerCase()}`,
      });
    console.log(rules);
  }

  if (field.maxLength) {
    rules.push({
      max: field.maxLength,
      message: `${field.label} tối đa ${field.maxLength} ký tự`,
    });
    console.log(rules);
  }

  if (field.minValue !== undefined) {
    rules.push({
      type: "number",
      min: field.minValue,
      message: `${field.label} phải >= ${field.minValue}`,
    });
    console.log(rules);
  }

  if (field.maxValue !== undefined) {
    rules.push({
      type: "number",
      max: field.maxValue,
      message: `${field.label} phải <= ${field.maxValue}`,
    });
    console.log(rules);
  }

  return rules;
};

export const renderField = (field: any, handleUpload: any) => {
  switch (field.type) {
    case "text":
      return <Input placeholder={`Nhập ${field.label.toLowerCase()}`} />;

    case "number":
      return (
        <InputNumber
          style={{ width: "100%" }}
          placeholder={`Nhập ${field.label.toLowerCase()}`}
        />
      );

    case "file_upload":
      return (
        <Upload
          beforeUpload={beforeUpload}
          onChange={(info) => handleUpload(info.file)}
          listType="picture"
          maxCount={1}
          accept="image/*"
        >
          <Button className="flex flex-row items-center ">
            <CloudUploadOutlined className="text-[16px]" />
            Chọn tệp tin (tối đa 5MB)
          </Button>
        </Upload>
      );
    default:
      return null;
  }
};
/* eslint-enable */
