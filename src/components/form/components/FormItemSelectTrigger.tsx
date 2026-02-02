import { SelectTrigger } from "@/components/ui/select";
import type { ComponentProps } from "react";

import { useFormItemContext } from "../FormItem";

export default function FormItemSelectTrigger(
  props: ComponentProps<typeof SelectTrigger>,
) {
  const { formControlProps } = useFormItemContext();
  return <SelectTrigger {...formControlProps} {...props} />;
}
