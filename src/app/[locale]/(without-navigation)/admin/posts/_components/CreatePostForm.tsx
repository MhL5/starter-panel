import DropArea from "@/components/DropArea";
import { MdxEditorDynamic } from "@/components/MdxEditor/MdxEditor";
import { FormItem } from "@/components/form/FormItem";
import {
  FormItemError,
  FormItemLabel,
} from "@/components/form/components/FormItemField";
import FormItemInput from "@/components/form/components/FormItemInput";
import FormItemSelectTrigger from "@/components/form/components/FormItemSelectTrigger";
import { focusOnFirstInvalidInput } from "@/components/form/utils/focusOnFirstInvalidInput";
import Img from "@/components/ui/Img";
import {
  TagsInput,
  TagsInputErrorMessage,
  TagsInputInfo,
  TagsInputInput,
  TagsInputList,
  TagsInputTag,
} from "@/components/ui/TagsInput";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldContent, FieldGroup } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { adminApiSecret } from "@/features/admin/constants/adminConstants";
import { adminCreatePosts } from "@/features/posts/services/adminCreatePosts";
import type { PostType } from "@/features/posts/types/postTypes";
import { adminDeleteImage } from "@/features/upload/services/adminDeleteImageDeleteImage";
import { adminUploadImage } from "@/features/upload/services/adminUploadImage";
import LocaleFlag from "@/i18n/components/LocaleFlag/LocaleFlag";
import { useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useForm } from "@tanstack/react-form";
import { Trash2 } from "lucide-react";
import { type Locale, useTranslations } from "next-intl";
import { useId, useTransition } from "react";
import { toast } from "sonner";
import z from "zod";

type FormSchema = z.infer<typeof formSchema>;

const formSchema = z.object({
  title: z.string().min(5).max(32),
  slug: z.string().min(5).max(32),
  excerpt: z.string().min(20).max(100),
  blogkey: z.string().min(5).max(32),

  content: z.string().min(200),

  tags: z.string().min(2),

  lang: z.literal(routing.locales),
  type: z.literal(["blog", "tips"]),

  author_id: z.number().min(1),

  preview_image: z.string().min(5).max(255),
});

const stringInputsData = [
  { name: "title", labelTKey: "title", placeHolderTKey: "titlePlaceholder" },
  { name: "slug", labelTKey: "slug", placeHolderTKey: "slugPlaceholder" },
  {
    name: "excerpt",
    labelTKey: "excerpt",
    placeHolderTKey: "excerptPlaceholder",
  },
  {
    name: "blogkey",
    labelTKey: "blogkey",
    placeHolderTKey: "blogkeyPlaceholder",
  },
] as const;

export default function CreatePostForm() {
  const t = useTranslations("app.admin/posts.createPost");
  const router = useRouter();
  const [isRedirecting, startTransition] = useTransition();
  const form = useForm({
    defaultValues: {
      lang: routing.defaultLocale,
      title: "",
      type: "blog",
      slug: "",
      author_id: 1,
      excerpt: "",
      content: "",
      tags: "",
      blogkey: "",
      preview_image: "",
    } as FormSchema satisfies FormSchema,
    validators: {
      onSubmit: formSchema,
    },
    onSubmitInvalid: () => {
      focusOnFirstInvalidInput();
    },
    onSubmit: async ({ value }) => {
      try {
        await adminCreatePosts({
          body: {
            rq: adminApiSecret,
            ...value,
          },
        });
        toast.success(t("form.success"));
        startTransition(() => {
          router.push("/admin");
        });
      } catch {
        toast.error(t("form.error"));
      }
    },
  });
  const formId = useId();

  const isWorking = form.state.isSubmitting || isRedirecting;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("cardTitle")}</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            {stringInputsData.map(({ labelTKey, placeHolderTKey, name }) => (
              <form.Field name={name} key={t(`form.${labelTKey}`)}>
                {(field) => (
                  <FormItem field={field}>
                    <FormItemLabel className="capitalize">
                      {t(`form.${labelTKey}`)}
                    </FormItemLabel>
                    <FormItemInput
                      disabled={isWorking}
                      placeholder={t(`form.${placeHolderTKey}`)}
                    />
                    <FormItemError />
                  </FormItem>
                )}
              </form.Field>
            ))}

            <form.Field name="content">
              {(field) => (
                <FormItem field={field}>
                  <FormItemLabel>{t("form.content")}</FormItemLabel>
                  <MdxEditorDynamic
                    readOnly={isWorking}
                    editorRef={null}
                    markdown={field.state.value}
                    onChange={field.handleChange}
                  />

                  <FormItemError />
                </FormItem>
              )}
            </form.Field>

            <form.Field name="tags">
              {(field) => (
                <FormItem field={field}>
                  <FormItemLabel>
                    {t("form.tags")} <TagsInputInfo />
                  </FormItemLabel>

                  <TagsInput
                    value={field.state.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)}
                    onChange={(value) => field.handleChange(value.join(","))}
                    disabled={isWorking}
                    maxTags={20}
                  >
                    <TagsInputInput placeholder={t("form.tagsPlaceholder")} />
                    <TagsInputErrorMessage />

                    <TagsInputList>
                      {(value) =>
                        value.map((tag) => (
                          <TagsInputTag key={tag} value={tag}>
                            {tag}
                          </TagsInputTag>
                        ))
                      }
                    </TagsInputList>
                  </TagsInput>

                  <FormItemError />
                </FormItem>
              )}
            </form.Field>

            <form.Field name="lang">
              {(field) => {
                return (
                  <FormItem field={field}>
                    <FieldContent>
                      <FormItemLabel>{t("form.language")}</FormItemLabel>
                      <FormItemError />
                    </FieldContent>

                    <Select
                      name={field.name}
                      value={field.state.value}
                      disabled={isWorking}
                      onValueChange={(v: Locale) => field.handleChange(v)}
                    >
                      <FormItemSelectTrigger className="min-w-[120px]">
                        <SelectValue
                          placeholder={t("form.selectPlaceholder")}
                        />
                      </FormItemSelectTrigger>
                      <SelectContent position="item-aligned">
                        {routing.locales.map((locale) => (
                          <SelectItem key={locale} value={locale}>
                            <LocaleFlag locale={locale} />
                            {locale}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                );
              }}
            </form.Field>
            <form.Field name="type">
              {(field) => {
                return (
                  <FormItem field={field}>
                    <FieldContent>
                      <FormItemLabel>{t("form.type")}</FormItemLabel>
                      <FormItemError />
                    </FieldContent>

                    <Select
                      name={field.name}
                      value={field.state.value}
                      disabled={isWorking}
                      onValueChange={(v: PostType) => field.handleChange(v)}
                    >
                      <FormItemSelectTrigger className="min-w-[120px]">
                        <SelectValue placeholder="Select" />
                      </FormItemSelectTrigger>
                      <SelectContent position="item-aligned">
                        <SelectItem value="blog">{t("form.blog")}</SelectItem>
                        <SelectItem value="tips">{t("form.tips")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                );
              }}
            </form.Field>

            <form.Field name="preview_image">
              {(field) => {
                return (
                  <FormItem field={field}>
                    <FormItemLabel>{t("form.image")}</FormItemLabel>

                    <DropArea
                      disabled={isWorking || Boolean(field.state.value)}
                      multiple={false}
                      onDrop={async (e) => {
                        const imageFile = e.dataTransfer.files?.[0];
                        if (!imageFile) return;
                        const url = await adminUploadImage({
                          imageFile,
                          type: "preview",
                        });
                        field.handleChange(url.url);
                      }}
                      onChange={async (e) => {
                        const imageFile = e.target.files?.[0];
                        if (!imageFile) return;
                        const url = await adminUploadImage({
                          imageFile,
                          type: "preview",
                        });
                        field.handleChange(url.url);
                      }}
                    />
                    {field.state.value && (
                      <Card className="relative h-80 w-sm! p-0">
                        <Img
                          src={field.state.value}
                          alt=""
                          width={800}
                          height={400}
                          className="size-full object-cover"
                        />
                        <Button
                          variant="destructive"
                          type="button"
                          onClick={async () => {
                            await adminDeleteImage({
                              body: { url: field.state.value },
                            });
                            field.handleChange("");
                          }}
                          className="absolute end-2 top-2"
                          title={t("form.deletePreviewImage")}
                        >
                          <Trash2 />
                        </Button>
                      </Card>
                    )}
                    <FormItemError />
                  </FormItem>
                );
              }}
            </form.Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation="horizontal">
          <Button
            disabled={isWorking}
            type="button"
            variant="outline"
            onClick={() => form.reset()}
          >
            {t("form.reset")}
          </Button>
          <Button disabled={isWorking} type="submit" form={formId}>
            {t("form.submit")}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
