import { Component, ElementRef, EventEmitter, Input, OnInit, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { NgbDropdown } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-field-with-suggestions',
  templateUrl: './field-with-suggestions.component.html',
  styleUrls: ['./field-with-suggestions.component.sass']
})
export class FieldWithSuggestionsComponent implements OnInit {

  @Input() parentMenuOpen = false;
  @Input() value!: string;
  @Input() sideNoteLabel!: string;
  @Input() suggestionsStructure!: any[];
  @Input() trigger = '';
  @Output() userInputOutput = new EventEmitter<string>();
  @ViewChild('inputField') private inputField!: ElementRef;
  @ViewChild('suggestionsDropdown', { static: true }) private suggestionsDropdown!: NgbDropdown;
  @ViewChildren('suggestionsList') private suggestionsList!: QueryList<ElementRef>;

  suggestions: any[] | undefined = [];
  private availableOptions: any[] | undefined;

  constructor() { }

  ngOnInit(): void {
    this.availableOptions = this.suggestionsStructure.map(s => s[0]);
  }

  showSuggestions(event: any) {
    this.showSuggestionsForGivenInput(event.target.value);
  }

  processArrowKey(event: KeyboardEvent) {
    if (this.suggestionsDropdown.isOpen() && event.key === 'ArrowDown') {
      this.suggestionsList.toArray()[0].nativeElement.focus();
    }
  }

  onSelectSuggestion(event: any, suggestion: string) {
    if (this.suggestionsDropdown.isOpen()) {
      const lastIndexTrigger = this.getLastIndexTrigger(this.value);
      const lastIndexSpace = this.value.lastIndexOf(' ');
      const lastIndexTriggerOrSpace = this.getLastIndexTriggerOrSpace(lastIndexTrigger, lastIndexSpace);
      const valueToAppendTo = this.value.substring(0, lastIndexTriggerOrSpace + 1);

      if (suggestion.indexOf(' ') > -1) {
        this.value = valueToAppendTo + '"' + suggestion + '"';
      } else {
        this.value = valueToAppendTo + suggestion;
      }
      this.inputField.nativeElement.focus();
      this.suggestionsDropdown.close();
      this.userInputOutput.emit(this.value);
    }
    event.preventDefault();
    event.stopPropagation();
  }

  private getLastIndexTrigger(inputText: string): number {
    let lastIndexTrigger = inputText.lastIndexOf(this.trigger);
    let done = lastIndexTrigger === -1;
    while (!done) {
      if (lastIndexTrigger === 0 || inputText.charAt(lastIndexTrigger - 1) === ' ') {
        done = true;
      } else {
        lastIndexTrigger = inputText.lastIndexOf(this.trigger, lastIndexTrigger - 1);
      }
    }
    return lastIndexTrigger;
  }

  private showSuggestionsForGivenInput(inputText: string) {
    if (inputText) {
      const lastIndexTrigger = this.getLastIndexTrigger(inputText);
      const lastIndexSpace = inputText.lastIndexOf(' ');
      if (lastIndexTrigger === inputText.length - 1) {
        if (lastIndexTrigger === 0 || inputText.charAt(lastIndexTrigger - 1) === ' ') {
          const possibleSuggestions = this.availableOptions;
          this.setSuggestionsList(undefined, possibleSuggestions);
        } else {
          this.suggestionsDropdown.close();
        }
      } else if (lastIndexTrigger > -1 && lastIndexSpace === inputText.length - 1 &&
          inputText.indexOf(' ', lastIndexTrigger) === lastIndexSpace) {
        // we typed the complete command
        const argument = inputText.substring(lastIndexTrigger + 1, lastIndexSpace);
        const values = this.suggestionsStructure.find(a => a[0].value === argument)[1];
        if (values != null) {
          const possibleSuggestions = values;
          this.setSuggestionsList(undefined, possibleSuggestions);
        } else {
          this.suggestionsDropdown.close();
        }
      } else {
        let textToMatch: string;
        let possibleSuggestions: any[] | undefined;
        if (inputText.length - 1 > lastIndexSpace && lastIndexSpace > lastIndexTrigger) {
          // we're inside the argument value
          const argument = inputText.substring(lastIndexTrigger + 1, lastIndexSpace);
          possibleSuggestions = this.suggestionsStructure.find(a => a[0].value === argument)[1];
          textToMatch = inputText.substring(lastIndexSpace + 1);
        } else {
          // we're inside the argument
          possibleSuggestions = this.availableOptions;
          textToMatch = inputText.substring(lastIndexTrigger + 1);
        }
        this.setSuggestionsList(textToMatch, possibleSuggestions);
      }
    } else {
      this.suggestionsDropdown.close();
    }
    this.userInputOutput.emit(this.value);
  }

  private setSuggestionsList(textToMatch: string | undefined, possibleSuggestions: any[] | undefined) {
    if (textToMatch) {
      if (possibleSuggestions) {
        this.suggestions = possibleSuggestions.filter(s => s.value.toLowerCase().startsWith(textToMatch.toLowerCase()));
        this.suggestionsDropdown.open();
      }
    } else {
      this.suggestions = possibleSuggestions;
      this.suggestionsDropdown.open();
    }
  }

  private getLastIndexTriggerOrSpace(lastIndexTrigger: number, lastIndexSpace: number): number {
    if (lastIndexTrigger > lastIndexSpace) {
      return lastIndexTrigger;
    } else {
      return lastIndexSpace;
    }
  }
}
