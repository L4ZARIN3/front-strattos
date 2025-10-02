import { z } from "zod"
import { notFound } from '@tanstack/react-router';
import { codeRule } from "../../../shared/rules/code.rule";

export async function recoveryAccountConfirmGuard({ params }: {params: {session: string; code: string; }}) {
    try {
        const schema = z.object({
            session: z.string().uuid(),
            code: codeRule,
        })
        const validatedParams = schema.parse(params);
        console.log(validatedParams);
        return validatedParams;
    } catch {
        throw notFound();
    }
}
