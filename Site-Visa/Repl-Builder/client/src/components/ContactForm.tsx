import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateLead } from "@/hooks/use-leads";
import { useTranslation } from "react-i18next";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Send } from "lucide-react";

export function ContactForm() {
  const { t } = useTranslation();
  const createLead = useCreateLead();

  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      name: "",
      phone: "",
      city: "",
      licenseCategory: "",
      comment: "",
    },
  });

  const onSubmit = (data: InsertLead) => {
    createLead.mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  };

  return (
    <div className="bg-card border border-border/50 rounded-2xl shadow-xl shadow-primary/5 p-6 md:p-8 lg:p-10">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-primary mb-2">{t('form.title')}</h3>
        <p className="text-muted-foreground">{t('form.subtitle')}</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form.name')}</FormLabel>
                  <FormControl>
                    <Input placeholder="Ivan Ivanov" {...field} className="h-12 bg-background/50" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form.phone')}</FormLabel>
                  <FormControl>
                    <Input placeholder="+375 29 123 45 67" {...field} className="h-12 bg-background/50" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form.city')}</FormLabel>
                  <FormControl>
                    <Input placeholder="Minsk" {...field} className="h-12 bg-background/50" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="licenseCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form.category')}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-12 bg-background/50">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="C">Category C</SelectItem>
                      <SelectItem value="CE">Category CE</SelectItem>
                      <SelectItem value="C_CE">Both C & CE</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="comment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('form.comment')}</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="..." 
                    className="min-h-[100px] bg-background/50 resize-none" 
                    {...field} 
                    value={field.value || ''} // Handle null value
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            size="lg"
            className="w-full bg-destructive hover:bg-destructive/90 text-white font-bold h-14 text-lg shadow-lg shadow-destructive/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
            disabled={createLead.isPending}
          >
            {createLead.isPending ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                {t('form.submitting')}
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                {t('form.submit')}
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
