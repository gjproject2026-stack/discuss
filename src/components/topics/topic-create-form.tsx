'use client';

import { useActionState, startTransition } from 'react';
import { Input, TextField, FieldError, TextArea, Button, Popover, Label, Form } from '@heroui/react';
import * as actions from '@/actions';
import FormButton from "@/components/common/form-button";

export default function TopicCreateForm() {
    const [formState, action, isPending] = useActionState(actions.createTopic, {
        errors: {},
    });

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => {
            action(formData);
        });
    }
    return (
        <Popover>
            <Popover.Trigger>
                <Button className="rounded-xl">
                    Create a Topic
                </Button>
            </Popover.Trigger>
            <Popover.Content placement="left">
                <Popover.Dialog>
                    <Popover.Heading className="text-lg">Create a Topic</Popover.Heading>
                    <Form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-4 p-4 w-80">
                            <TextField isInvalid={!!formState.errors.name} name="name">
                                <Label>Name</Label>
                                <Input placeholder="Name" className="bg-gray bg-gray-200 rounded-xl" />
                                {formState.errors.name && <FieldError>{formState.errors.name?.join(", ")}</FieldError>}
                            </TextField>
                            <TextField isInvalid={!!formState.errors.description} name="description">
                                <Label>Description</Label>
                                <TextArea placeholder="Description your topic" className="bg-gray bg-gray-100 rounded-xl" />
                                {formState.errors.description && <FieldError>{formState.errors.description?.join(", ")}</FieldError>}
                            </TextField>
                            {formState.errors._form ? <div className='rounded p-2 bg-red-200 border border-red-400'>{formState.errors._form?.join(', ')}</div> : null}
                            <FormButton isLoading={isPending} >Save</FormButton>
                        </div>
                    </Form>
                </Popover.Dialog>
            </Popover.Content>
        </Popover>
    );
}