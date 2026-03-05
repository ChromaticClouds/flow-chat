/**
 * Components
 */
import { Field, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

/**
 * Hooks
 */
import { useFieldContext } from '@/lib/form/form-context';

type FormFieldProps = {
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: 'on' | 'off';
};

export const FormField = ({
  label,
  type = 'text',
  placeholder = '',
  autoComplete = 'off',
}: FormFieldProps) => {
  const field = useFieldContext<string>();

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Field data-invalid={isInvalid}>
      <Label htmlFor={field.name}>{label}</Label>
      <Input
        className="h-10"
        id={field.name}
        type={type}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        aria-invalid={isInvalid}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
};
