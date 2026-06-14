'use client';

import { useActionState, startTransition } from 'react';
import * as actions from '@/actions';
import { Input, Button, Form, TextArea, TextField, Label, FieldError, Popover } from '@heroui/react';
import FormButton from '../common/form-button';

interface PostCreateForm {
    slug: string,
}
export default function PostCreateForm({ slug }: PostCreateForm) {
    const [formState, action, isPending] = useActionState(actions.createPost.bind(null, slug), {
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
                    Create a Post
                </Button>
            </Popover.Trigger>
            <Popover.Content placement="left">
                <Popover.Dialog>
                    <Popover.Heading className="text-lg">Create a Post</Popover.Heading>
                    <Form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-4 p-4 w-80">
                            <TextField isInvalid={!!formState.errors.title} name="title">
                                <Label>Title</Label>
                                <Input placeholder="Title" className="bg-gray bg-gray-200 rounded-xl" />
                                {formState.errors.title && <FieldError>{formState.errors.title?.join(", ")}</FieldError>}
                            </TextField>
                            <TextField isInvalid={!!formState.errors.content} name="content">
                                <Label>Content</Label>
                                <TextArea placeholder="Content" className="bg-gray bg-gray-100 rounded-xl" />
                                {formState.errors.content && <FieldError>{formState.errors.content?.join(", ")}</FieldError>}
                            </TextField>
                            {formState.errors._form ? <div className='rounded p-2 bg-red-200 border border-red-400'>{formState.errors._form?.join(', ')}</div> : null}
                            <FormButton isLoading={isPending} >Create Post</FormButton>
                        </div>
                    </Form>
                </Popover.Dialog>
            </Popover.Content>
        </Popover>
    );

}