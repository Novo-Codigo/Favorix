import { emailSchema } from "@/schemas/email.schema";
import { createMemo, createSignal, createUniqueId, Show } from "solid-js";

export function EmailInput(props: { onValidSubmit: (email: string) => void }) {
  const id = createUniqueId();
  const [value, setValue] = createSignal<string>("");
  const [touched, setTouched] = createSignal<boolean>(false);
  const result = createMemo(() => emailSchema.safeParse(value()));
  const error = () => (touched() ? result().error?.issues[0]?.message : undefined);

  return (
    <form
      class="flex flex-col gap-3"
      novalidate
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        const parsed = emailSchema.safeParse(value());
        if (parsed.success) props.onValidSubmit(parsed.data);
      }}
    >
      <Show when={error()}>
        <p id={`${id}-error`} role="alert" class="text-sm text-[#aa3430] text-center">{error()}</p>
      </Show>

      <input
        class="w-full border-1 px-2 py-1.5 accent-transparent rounded-md border-accent bg-black text-text-primary"
        id={id}
        name="email"
        type="email"
        autocomplete="email"
        placeholder="Email address"
        value={value()}
        onInput={(e) => setValue(e.currentTarget.value)}
        onBlur={() => setTouched(true)}
        aria-invalid={error() ? "true" : "false"}
        aria-describeby={error() ? `${id}-error` : undefined}
      />

      <button type="submit" class="bg-accent rounded-md font-bold py-1.5 cursor-pointer">SEND MAGIC LINK</button>
    </form >
  );
}