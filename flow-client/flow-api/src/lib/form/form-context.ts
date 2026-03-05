import { FormField } from '@/components/form/form-field';
import { createFormHook, createFormHookContexts } from '@tanstack/react-form';

export const { fieldContext, useFieldContext, formContext, useFormContext } =
  createFormHookContexts();

export const { useAppForm } = createFormHook({
  fieldComponents: {
    FormField,
  },
  formComponents: {},
  fieldContext,
  formContext,
})