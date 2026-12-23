"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { Controller, useForm, type FieldErrors } from "react-hook-form";

import { RichTextField } from "@/components/courses/rich-text-field";
import { LinkButton } from "@/components/shared/link-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/toast";
import { levels, platforms, weekdays } from "@/config/courses";
import { courseSchema, type CourseValues } from "@/lib/validations/course";
import { getErrorMessage } from "@/redux/errors";
import {
  useCreateCourseMutation,
  useUpdateCourseMutation,
} from "@/redux/features/course/course.api";
import type { Category } from "@/types";

const listPage = "/dashboard/instructor/courses";
const inputSize = "h-10 pointer-coarse:h-11";
const selectSize = "w-full [&_select]:h-10 pointer-coarse:[&_select]:h-11";
const fieldNames = Object.keys(courseSchema.shape) as (keyof CourseValues)[];

/** An empty field is undefined. With `valueAsNumber` it is NaN, which a number input cannot show. */
const asNumber = {
  setValueAs: (value: string | number | undefined) =>
    value === "" || value === undefined ? undefined : Number(value),
};

type CourseFormProps = {
  categories: Category[];
  /** The course to edit. Leave it out to create a new course. */
  course?: { id: string; values: CourseValues };
};

/** The ids start with "course-" because Next.js keeps the previous page hidden in the DOM. */
export function CourseForm({ categories, course }: CourseFormProps) {
  const router = useRouter();
  const [createCourse] = useCreateCourseMutation();
  const [updateCourse] = useUpdateCourseMutation();
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<CourseValues>({
    resolver: zodResolver(courseSchema),
    // The form moves focus itself, because this option does not follow the order on the page.
    shouldFocusError: false,
    defaultValues: course?.values ?? {
      title: "",
      description: "",
      outcomes: "",
      platform: "Zoom",
      startDate: "",
      days: [],
      startTime: "",
      meetingLink: "",
    },
  });

  function focusFirstError(errors: FieldErrors<CourseValues>) {
    const firstError = fieldNames.find((name) => errors[name]);
    if (firstError) setFocus(firstError);
  }

  async function onSubmit(values: CourseValues) {
    try {
      if (course) await updateCourse({ id: course.id, data: values }).unwrap();
      else await createCourse(values).unwrap();
    } catch (error) {
      setError("root", {
        message: getErrorMessage(
          error,
          "The course was not saved. Check your connection and try again."
        ),
      });
      return;
    }

    // Next.js can keep this page in memory. The next new course starts empty, and an edited
    // course keeps what was saved.
    reset(course ? values : undefined);
    toast.add({
      title: course ? "Your changes were saved." : `"${values.title}" was created.`,
      type: "success",
    });
    router.push(listPage);
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit(onSubmit, focusFirstError)}
      className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]"
    >
      <div className="flex min-w-0 flex-col gap-6">
        <Card>
          <CardContent>
            <FieldSet>
              <FieldLegend className="mb-4 text-lg! font-semibold">
                Course details
              </FieldLegend>
              <FieldGroup>
                <Field data-invalid={!!errors.title}>
                  <FieldLabel htmlFor="course-title">Title</FieldLabel>
                  <Input
                    id="course-title"
                    aria-invalid={!!errors.title}
                    aria-describedby={errors.title && "course-title-error"}
                    className={inputSize}
                    {...register("title")}
                  />
                  <FieldError id="course-title-error" errors={[errors.title]} />
                </Field>
                <Controller
                  control={control}
                  name="description"
                  render={({ field, fieldState }) => (
                    <RichTextField
                      id="course-description"
                      label="Description"
                      help="Students see text, headings, lists, links and tables. Images are removed."
                      minHeight={280}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      error={fieldState.error}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="outcomes"
                  render={({ field, fieldState }) => (
                    <RichTextField
                      id="course-outcomes"
                      label="What students will learn"
                      help="List what a student can do after the course."
                      minHeight={180}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      error={fieldState.error}
                    />
                  )}
                />
              </FieldGroup>
            </FieldSet>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <FieldSet>
              <FieldLegend className="mb-4 text-lg! font-semibold">
                Live sessions
              </FieldLegend>
              <FieldGroup>
                <FieldSet>
                  <FieldLegend id="course-platform-label" variant="label">
                    Platform
                  </FieldLegend>
                  <Controller
                    control={control}
                    name="platform"
                    render={({ field }) => (
                      <RadioGroup
                        aria-labelledby="course-platform-label"
                        name={field.name}
                        value={field.value}
                        onValueChange={field.onChange}
                        className="sm:grid-cols-2"
                      >
                        {platforms.map((platform) => (
                          <FieldLabel key={platform}>
                            <Field
                              orientation="horizontal"
                              className="pointer-coarse:min-h-11"
                            >
                              <RadioGroupItem value={platform} />
                              {platform}
                            </Field>
                          </FieldLabel>
                        ))}
                      </RadioGroup>
                    )}
                  />
                </FieldSet>
                <Controller
                  control={control}
                  name="days"
                  // After a failed submit, changing the days checks the start date again.
                  rules={{ deps: "startDate" }}
                  render={({ field, fieldState }) => (
                    <FieldSet
                      data-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid ? "course-days-error" : undefined
                      }
                    >
                      <FieldLegend variant="label">Days</FieldLegend>
                      <div className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
                        {weekdays.map((day, index) => (
                          <FieldLabel key={day}>
                            <Field
                              orientation="horizontal"
                              className="pointer-coarse:min-h-11"
                            >
                              <Checkbox
                                // The form moves focus here when no day is chosen.
                                ref={index === 0 ? field.ref : undefined}
                                aria-invalid={fieldState.invalid}
                                checked={field.value.includes(day)}
                                onCheckedChange={(checked) =>
                                  field.onChange(
                                    checked
                                      ? [...field.value, day]
                                      : field.value.filter((value) => value !== day)
                                  )
                                }
                              />
                              {day}
                            </Field>
                          </FieldLabel>
                        ))}
                      </div>
                      <FieldError
                        id="course-days-error"
                        errors={[fieldState.error]}
                      />
                    </FieldSet>
                  )}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field data-invalid={!!errors.startDate}>
                    <FieldLabel htmlFor="course-start-date">
                      First session date
                    </FieldLabel>
                    <Input
                      id="course-start-date"
                      type="date"
                      aria-invalid={!!errors.startDate}
                      aria-describedby={errors.startDate && "course-start-date-error"}
                      className={inputSize}
                      {...register("startDate")}
                    />
                    <FieldError
                      id="course-start-date-error"
                      errors={[errors.startDate]}
                    />
                  </Field>
                  <Field data-invalid={!!errors.startTime}>
                    <FieldLabel htmlFor="course-start-time">
                      Start time (UTC)
                    </FieldLabel>
                    <Input
                      id="course-start-time"
                      type="time"
                      aria-invalid={!!errors.startTime}
                      aria-describedby={
                        errors.startTime
                          ? "course-start-time-error"
                          : "course-start-time-help"
                      }
                      className={inputSize}
                      {...register("startTime")}
                    />
                    {errors.startTime ? (
                      <FieldError
                        id="course-start-time-error"
                        errors={[errors.startTime]}
                      />
                    ) : (
                      <FieldDescription id="course-start-time-help">
                        Students see this time with &quot;UTC&quot; next to it.
                      </FieldDescription>
                    )}
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field data-invalid={!!errors.sessionMinutes}>
                    <FieldLabel htmlFor="course-session-minutes">
                      Session length (minutes)
                    </FieldLabel>
                    <Input
                      id="course-session-minutes"
                      type="number"
                      min={1}
                      inputMode="numeric"
                      aria-invalid={!!errors.sessionMinutes}
                      aria-describedby={
                        errors.sessionMinutes && "course-session-minutes-error"
                      }
                      className={inputSize}
                      {...register("sessionMinutes", asNumber)}
                    />
                    <FieldError
                      id="course-session-minutes-error"
                      errors={[errors.sessionMinutes]}
                    />
                  </Field>
                  <Field data-invalid={!!errors.sessionCount}>
                    <FieldLabel htmlFor="course-session-count">
                      Number of sessions
                    </FieldLabel>
                    <Input
                      id="course-session-count"
                      type="number"
                      min={1}
                      inputMode="numeric"
                      aria-invalid={!!errors.sessionCount}
                      aria-describedby={
                        errors.sessionCount && "course-session-count-error"
                      }
                      className={inputSize}
                      {...register("sessionCount", asNumber)}
                    />
                    <FieldError
                      id="course-session-count-error"
                      errors={[errors.sessionCount]}
                    />
                  </Field>
                </div>
                <Field data-invalid={!!errors.meetingLink}>
                  <FieldLabel htmlFor="course-meeting-link">
                    Meeting link (optional)
                  </FieldLabel>
                  <Input
                    id="course-meeting-link"
                    type="url"
                    placeholder="https://"
                    aria-invalid={!!errors.meetingLink}
                    aria-describedby={
                      errors.meetingLink
                        ? "course-meeting-link-error"
                        : "course-meeting-link-help"
                    }
                    className={inputSize}
                    {...register("meetingLink")}
                  />
                  {errors.meetingLink ? (
                    <FieldError
                      id="course-meeting-link-error"
                      errors={[errors.meetingLink]}
                    />
                  ) : (
                    <FieldDescription id="course-meeting-link-help">
                      Used for every session without its own link. Only you and
                      students who paid can see it. You can add it later.
                    </FieldDescription>
                  )}
                </Field>
              </FieldGroup>
            </FieldSet>
          </CardContent>
        </Card>
      </div>

      {/* On wide screens this column stays in view, so Save course is always visible. */}
      <div className="flex min-w-0 flex-col gap-6 xl:sticky xl:top-24">
        <Card>
          <CardContent>
            <FieldSet>
              <FieldLegend className="mb-4 text-lg! font-semibold">
                Category and price
              </FieldLegend>
              <FieldGroup>
                <Field data-invalid={!!errors.category}>
                  <FieldLabel htmlFor="course-category">Category</FieldLabel>
                  <NativeSelect
                    id="course-category"
                    aria-invalid={!!errors.category}
                    aria-describedby={errors.category && "course-category-error"}
                    className={selectSize}
                    {...register("category")}
                  >
                    <NativeSelectOption value="">
                      Choose a category
                    </NativeSelectOption>
                    {categories.map(({ id, name }) => (
                      <NativeSelectOption key={id} value={id}>
                        {name}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                  <FieldError
                    id="course-category-error"
                    errors={[errors.category]}
                  />
                </Field>
                <Field data-invalid={!!errors.level}>
                  <FieldLabel htmlFor="course-level">Level</FieldLabel>
                  <NativeSelect
                    id="course-level"
                    aria-invalid={!!errors.level}
                    aria-describedby={errors.level && "course-level-error"}
                    className={selectSize}
                    {...register("level")}
                  >
                    <NativeSelectOption value="">Choose a level</NativeSelectOption>
                    {levels.map((level) => (
                      <NativeSelectOption key={level} value={level}>
                        {level}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                  <FieldError id="course-level-error" errors={[errors.level]} />
                </Field>
                <Field data-invalid={!!errors.price}>
                  <FieldLabel htmlFor="course-price">Price (US dollars)</FieldLabel>
                  <Input
                    id="course-price"
                    type="number"
                    min={1}
                    inputMode="numeric"
                    aria-invalid={!!errors.price}
                    aria-describedby={errors.price && "course-price-error"}
                    className={inputSize}
                    {...register("price", asNumber)}
                  />
                  <FieldError id="course-price-error" errors={[errors.price]} />
                </Field>
                <Field data-invalid={!!errors.totalSeats}>
                  <FieldLabel htmlFor="course-seats">Total seats</FieldLabel>
                  <Input
                    id="course-seats"
                    type="number"
                    min={1}
                    inputMode="numeric"
                    aria-invalid={!!errors.totalSeats}
                    aria-describedby={errors.totalSeats && "course-seats-error"}
                    className={inputSize}
                    {...register("totalSeats", asNumber)}
                  />
                  <FieldError
                    id="course-seats-error"
                    errors={[errors.totalSeats]}
                  />
                </Field>
              </FieldGroup>
            </FieldSet>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-3">
          <FieldError errors={[errors.root]} />
          <div className="flex gap-2">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
            >
              {isSubmitting && (
                <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
              )}
              {isSubmitting ? "Saving" : "Save course"}
            </Button>
            <LinkButton
              href={listPage}
              variant="outline"
              onClick={() => reset()}
            >
              Cancel
            </LinkButton>
          </div>
        </div>
      </div>
    </form>
  );
}
