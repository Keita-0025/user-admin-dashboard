import { memo, useState, useEffect, type ChangeEvent } from "react";
import { Heading, Stack } from "@chakra-ui/react";
import type { JsonPlaceholderUser } from "../../../shared/types";
import { PrimaryInput } from "../../../shared/components/PrimaryInput";

type UserEditFormProps = {
  user: JsonPlaceholderUser;
  onFormChange: (user: JsonPlaceholderUser) => void;
};

export const UserEditForm = memo(
  ({ user, onFormChange }: UserEditFormProps) => {
    const [form, setForm] = useState<JsonPlaceholderUser>({
      ...user,
      address: { ...user.address, geo: { ...user.address.geo } },
      company: { ...user.company },
    });

    useEffect(() => {
      onFormChange(form);
    }, [form, onFormChange]);

    const handleChange =
      (field: keyof JsonPlaceholderUser) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
      };

    const handleAddressChange =
      (field: keyof JsonPlaceholderUser["address"]) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({
          ...prev,
          address: { ...prev.address, [field]: e.target.value },
        }));
      };

    const handleCompanyChange =
      (field: keyof JsonPlaceholderUser["company"]) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({
          ...prev,
          company: { ...prev.company, [field]: e.target.value },
        }));
      };

    return (
      <Stack gap={4}>
        <Stack gap={2}>
          <Heading size="sm">基本情報</Heading>
          <PrimaryInput
            placeholder="名前"
            value={form.name}
            onChange={handleChange("name")}
          />
          <PrimaryInput
            placeholder="ユーザー名"
            value={form.username}
            onChange={handleChange("username")}
          />
          <PrimaryInput
            placeholder="メールアドレス"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
          />
        </Stack>

        <Stack gap={2}>
          <Heading size="sm">連絡先</Heading>
          <PrimaryInput
            placeholder="電話番号"
            value={form.phone}
            onChange={handleChange("phone")}
          />
          <PrimaryInput
            placeholder="ウェブサイト"
            value={form.website}
            onChange={handleChange("website")}
          />
        </Stack>

        <Stack gap={2}>
          <Heading size="sm">住所</Heading>
          <PrimaryInput
            placeholder="番地"
            value={form.address.street}
            onChange={handleAddressChange("street")}
          />
          <PrimaryInput
            placeholder="部屋番号"
            value={form.address.suite}
            onChange={handleAddressChange("suite")}
          />
          <PrimaryInput
            placeholder="市区町村"
            value={form.address.city}
            onChange={handleAddressChange("city")}
          />
          <PrimaryInput
            placeholder="郵便番号"
            value={form.address.zipcode}
            onChange={handleAddressChange("zipcode")}
          />
        </Stack>

        <Stack gap={2}>
          <Heading size="sm">会社</Heading>
          <PrimaryInput
            placeholder="会社名"
            value={form.company.name}
            onChange={handleCompanyChange("name")}
          />
          <PrimaryInput
            placeholder="キャッチフレーズ"
            value={form.company.catchPhrase}
            onChange={handleCompanyChange("catchPhrase")}
          />
          <PrimaryInput
            placeholder="事業内容"
            value={form.company.bs}
            onChange={handleCompanyChange("bs")}
          />
        </Stack>
      </Stack>
    );
  }
);
