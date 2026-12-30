import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  input,
  type InputSignal,
  output,
  type OutputEmitterRef,
  type Signal,
  TemplateRef,
  ViewEncapsulation,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import {
  MatRadioButton,
  type MatRadioChange,
  MatRadioGroup,
} from "@angular/material/radio";
import { MatTooltip } from "@angular/material/tooltip";
import { VoteyTranslatePipe } from "../translation/votey-translate.pipe";
import { VoteyTextComponent } from "../text/votey-text.component";
import {
  injectVoteyTranslator,
  type VoteyTranslator,
} from "../translation/votey-translation";
import { VoteyFormControlApplyDirective } from "../directives/votey-form-control-apply.directive";
import { VoteyFormErrorComponent } from "../form-error/votey-form-error.component";
import { VoteyRadioOptionContentDirective } from "./votey-radio-option-content.directive";

export type VoteyRadioButtonLabelPosition = "before" | "after";

interface VtRadioOptionBase<T> {
  readonly value: T;
  readonly disabled?: boolean;
  readonly required?: boolean;
  readonly error?: boolean;
  readonly labelPosition?: VoteyRadioButtonLabelPosition;
  readonly id?: string;
  readonly className?: string;
  readonly dataCy?: string;
}

export type VtRadioOption<T = unknown> = VtRadioOptionBase<T> &
  (
    | { readonly label: string; readonly ariaLabel?: string }
    | { readonly label?: never; readonly ariaLabel: string }
  );

@Component({
  selector: "vt-radio-button",
  templateUrl: "./votey-radio-button.component.html",
  styleUrl: "./votey-radio-button.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    MatRadioButton,
    MatRadioGroup,
    MatTooltip,
    NgTemplateOutlet,
    ReactiveFormsModule,
    VoteyFormErrorComponent,
    VoteyTextComponent,
    VoteyTranslatePipe,
  ],
})
export class VoteyRadioButtonComponent extends VoteyFormControlApplyDirective<unknown> {
  private readonly translator: VoteyTranslator = injectVoteyTranslator();
  private readonly optionContents: Signal<
    readonly VoteyRadioOptionContentDirective[]
  > = contentChildren(VoteyRadioOptionContentDirective, {
    descendants: true,
  });

  public readonly options: InputSignal<readonly VtRadioOption[]> =
    input.required<readonly VtRadioOption[]>();

  public readonly groupName: InputSignal<string> = input<string>("");
  public readonly groupLabelPosition: InputSignal<VoteyRadioButtonLabelPosition> =
    input<VoteyRadioButtonLabelPosition>("after");
  public readonly groupDisabled: InputSignal<boolean> = input<boolean>(false);
  public readonly groupRequired: InputSignal<boolean> = input<boolean>(false);
  public readonly groupClass: InputSignal<string> = input<string>("");
  public readonly tooltip: InputSignal<string> = input<string>("");
  public readonly disabledNote: InputSignal<string> = input<string>("");
  public readonly ignoredErrors: InputSignal<string[]> = input<string[]>([]);

  public readonly change: OutputEmitterRef<MatRadioChange> =
    output<MatRadioChange>();

  protected readonly groupAccessibleLabel: Signal<string> = computed<string>(
    () =>
      this.options()
        .map((option) =>
          this.translator.translate(option.ariaLabel ?? option.label ?? "")
        )
        .join(", ")
  );
  protected readonly resolvedTooltip: Signal<string> = computed<string>(() =>
    (this.groupDisabled() ? this.disabledNote() : this.tooltip()).trim()
  );
  protected readonly optionContentTemplates: Signal<
    Readonly<Record<string, TemplateRef<unknown>>>
  > = computed<Readonly<Record<string, TemplateRef<unknown>>>>(() => {
    const templates: Record<string, TemplateRef<unknown>> = {};

    for (const optionContent of this.optionContents()) {
      templates[optionContent.optionId()] = optionContent.templateRef;
    }

    return templates;
  });

  protected get errorKeys(): string[] {
    return this.formControl.invalid && this.formControl.touched
      ? Object.keys(this.formControl.errors ?? {})
      : [];
  }

  protected handleChange(event: MatRadioChange): void {
    this.change.emit(event);
  }
}
