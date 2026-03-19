export interface Label {
  label: {
    text: string;
  };
}
export interface Button {
  button: {
    text: string;
  };
}

export interface DataSubmitDetail {
  label: string;
  required?: boolean;
  name: string;
  type: string;
  maxLength?: number;
  minValue?: number;
  maxValue?: number;
}

export interface DataDetail {
  name: string;
  price: number;
  imageSrc: string;
}

export interface DataSubmitForm {
  form: DataSubmitDetail[];
}

export interface DataList {
  items: DataDetail[];
}

export interface LabelItem {
  type: "Label";
  customAttributes: Label;
}

export interface ButtonItem {
  type: "Button";
  customAttributes: Button;
}

export interface ProductListItem {
  type: "ProductList";
  customAttributes: {
    productlist: DataList;
  };
}

export interface ProductSubmitFormItem {
  type: "ProductSubmitForm";
  customAttributes: DataSubmitForm;
}
export type DataItem =
  | LabelItem
  | ButtonItem
  | ProductListItem
  | ProductSubmitFormItem;
export interface DataType {
  code: string;
  message: string;
  data: DataItem[];
}
