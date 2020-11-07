export const json = {
  // title: "Product Feedback Survey Example",
  // showProgressBar: "top",
  showCompletedPage: false,
  pages: [
    {
      elements: [
        {
          type: "microphone",
          name: "cq1",
          // text: "Some Text",
        },
        {
          type: "tagbox",
          name: "position-tags",
          title: "Choose job positions (Select2 Tagbox)...",
          choices: [
            "1|Designer",
            "2|Front-end Developer",
            "3|Back-end Developer",
            "4|Database Administrator",
            "5|System Engineer",
          ],
        },
        {
          type: "dropdown",
          name: "position-s2",
          title: "Choose job position (Select2)...",
          renderAs: "select2",
          choices: [
            "1|Designer",
            "2|Front-end Developer",
            "3|Back-end Developer",
            "4|Database Administrator",
            "5|System Engineer",
          ],
        },
        {
          type: "radiogroup",
          name: "position",
          title: "Choose job position (iCheck)...",
          isRequired: true,
          colCount: 0,
          choices: [
            "1|Designer",
            "2|Front-end Developer",
            "3|Back-end Developer",
            "4|Database Administrator",
            "5|System Engineer",
          ],
        },
        {
          type: "radiogroup",
          name: "position-pc",
          title: "Choose job position (Pretty checkbox)...",
          isRequired: true,
          renderAs: "prettycheckbox",
          colCount: 0,
          choices: [
            "1|Designer",
            "2|Front-end Developer",
            "3|Back-end Developer",
            "4|Database Administrator",
            "5|System Engineer",
          ],
        },
        {
          type: "barrating",
          name: "barrating1",
          ratingTheme: "css-stars",
          title: "Please rate the movie you've just watched",
          choices: ["1", "2", "3", "4", "5"],
        },
        {
          type: "imagepicker",
          name: "choosepicture",
          title: "What animal would you like to see first ?",
          choices: [
            {
              value: "lion",
              imageLink:
                "https://surveyjs.io/Content/Images/examples/image-picker/lion.jpg",
            },
            {
              value: "giraffe",
              imageLink:
                "https://surveyjs.io/Content/Images/examples/image-picker/giraffe.jpg",
            },
            {
              value: "panda",
              imageLink:
                "https://surveyjs.io/Content/Images/examples/image-picker/panda.jpg",
            },
            {
              value: "camel",
              imageLink:
                "https://surveyjs.io/Content/Images/examples/image-picker/camel.jpg",
            },
          ],
        },
        {
          type: "bootstrapslider",
          name: "bootstrapslider",
        },
        {
          type: "dropdown",
          renderAs: "select2",
          choicesByUrl: {
            url: "https://restcountries.eu/rest/v1/all",
          },
          name: "countries",
          title: "Please select the country you have arrived from:",
        },
        {
          type: "signaturepad",
          name: "sign",
          title: "Please enter your signature",
        },
        {
          type: "sortablelist",
          name: "lifepriopity",
          title: "Life Priorities ",
          isRequired: true,
          colCount: 0,
          choices: ["family", "work", "pets", "travels", "games"],
        },
        {
          name: "date",
          type: "datepicker",
          inputType: "date",
          title: "Your favorite date:",
          dateFormat: "mm/dd/yy",
          isRequired: true,
        },
      ],
    },
  ],
};
