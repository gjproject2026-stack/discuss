import { Input, Form } from "@heroui/react";
import { useSearchParams } from "next/navigation";
import * as action from '@/actions';

export default function SearchInput() {
    const searchParam = useSearchParams();
    return (
        <Form action={action.search}>
            <Input name="term" className="bg-gray-200 rounded-xl" defaultValue={searchParam.get('term') || ""} />
        </Form>
    );
}